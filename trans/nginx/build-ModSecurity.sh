#!/bin/sh
set -e

NGINX_VERSION=${NGINX_VERSION:-1.26.2}
WORKDIR=/opt
CORES=$(nproc)

cd "$WORKDIR"

echo "=== Building ModSecurity v3 with NGINX ${NGINX_VERSION} ==="

# 1. Build libModSecurity
echo ">>> Cloning ModSecurity..."
if [ ! -d ModSecurity ]; then
  git clone --depth 1 -b v3/master https://github.com/SpiderLabs/ModSecurity.git
fi

cd ModSecurity
echo ">>> Updating submodules..."
git submodule update --init --recursive

echo ">>> Running build.sh..."
./build.sh

echo ">>> Configuring ModSecurity..."
# FIXED: Point to pkg-config paths and use proper curl configuration
export PKG_CONFIG_PATH=/usr/lib/x86_64-linux-gnu/pkgconfig:/usr/share/pkgconfig

./configure \
    --prefix=/usr/local/modsecurity \
    --disable-examples \
    --with-ssdeep \
    --with-yajl \
    --with-curl=/usr \
    --with-lmdb \
    --with-geoip

echo ">>> Building ModSecurity..."
make -j${CORES}

echo ">>> Installing ModSecurity..."
make install
ldconfig

# Verify ModSecurity installation
if [ ! -f /usr/local/modsecurity/lib/libmodsecurity.so ]; then
    echo "❌ ModSecurity library not found!"
    exit 1
fi
echo "✅ ModSecurity installed: $(ls -lh /usr/local/modsecurity/lib/libmodsecurity.so*)"

cd ..

# 2. Clone nginx connector
echo ">>> Cloning ModSecurity-nginx connector..."
if [ ! -d ModSecurity-nginx ]; then
  git clone --depth 1 https://github.com/SpiderLabs/ModSecurity-nginx.git
fi

# 3. Download nginx source
echo ">>> Downloading NGINX ${NGINX_VERSION}..."
if [ ! -f "nginx-${NGINX_VERSION}.tar.gz" ]; then
  wget "http://nginx.org/download/nginx-${NGINX_VERSION}.tar.gz"
fi

if [ ! -d "nginx-${NGINX_VERSION}" ]; then
  tar xf "nginx-${NGINX_VERSION}.tar.gz"
fi

cd "nginx-${NGINX_VERSION}"

# 4. Build module
echo ">>> Configuring NGINX module..."
./configure \
    --with-compat \
    --with-cc-opt='-g -O2 -fstack-protector-strong -Wformat -Werror=format-security -I/usr/local/modsecurity/include' \
    --with-ld-opt='-Wl,-z,relro -Wl,-z,now -L/usr/local/modsecurity/lib' \
    --add-dynamic-module="${WORKDIR}/ModSecurity-nginx"

echo ">>> Building NGINX module..."
make modules -j${CORES}

# 5. Copy module
echo ">>> Installing module..."
mkdir -p /etc/nginx/modules
cp objs/ngx_http_modsecurity_module.so /etc/nginx/modules/

# Verify the module was built
if [ -f "/etc/nginx/modules/ngx_http_modsecurity_module.so" ]; then
    echo "✅ Module built successfully"
    file /etc/nginx/modules/ngx_http_modsecurity_module.so
    ldd /etc/nginx/modules/ngx_http_modsecurity_module.so | grep modsecurity || true
else
    echo "❌ Module build failed"
    exit 1
fi

echo "=== Build completed successfully ==="