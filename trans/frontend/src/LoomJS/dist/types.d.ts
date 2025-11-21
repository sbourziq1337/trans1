declare const EffectTag: {
    readonly PLACEMENT: 0;
    readonly UPDATE: 1;
    readonly DELETION: 2;
};
type EffectTag = typeof EffectTag[keyof typeof EffectTag];
declare const AuthTag: {
    readonly NONE: 0;
    readonly GUEST: 1;
    readonly LOGGED: 2;
};
type AuthTag = typeof AuthTag[keyof typeof AuthTag];
type SupportedElement = HTMLElement | SVGElement;
type FWDom = HTMLElement | SVGElement | Text;
interface FWProps {
    children?: Array<FWElement>;
    [key: string]: any;
}
interface FWElement {
    type: string | Function;
    props: FWProps;
}
type eventCallBack = (e: Event) => void;
type Hook = UseStateHook | UseEffectHook;
interface UseStateHook {
    type: "state";
    state: any;
    queue: Array<any>;
}
interface UseEffectHook {
    type: "effect";
    effect: () => void | (() => void);
    deps?: Array<any>;
    cleanup?: () => void;
}
interface Fiber {
    type: string | Function;
    props: FWProps;
    dom: HTMLElement | SVGElement | Text | null;
    parent?: Fiber;
    child?: Fiber;
    sibling?: Fiber;
    alternate?: Fiber;
    effect?: EffectTag;
    hooks?: Array<Hook>;
}
declare const log: {
    (...data: any[]): void;
    (message?: any, ...optionalParams: any[]): void;
};
declare const SVG_TAGS: Set<string>;
declare const SVG_CAMEL_CASE_ATTRS: Set<string>;
export { EffectTag, AuthTag, type FWElement, type FWProps, type Fiber, type eventCallBack, type UseStateHook, type UseEffectHook, type Hook, type FWDom, type SupportedElement, log, SVG_CAMEL_CASE_ATTRS, SVG_TAGS, };
//# sourceMappingURL=types.d.ts.map