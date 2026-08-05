import {
  type ComponentPublicInstance
} from "vue";
import type Vue from "vue";
import {
  type Vue as IVue
} from "vue/types/vue";
import {
  type ComponentOptions
} from "vue/types/options";

export type {
  IVue
};

export type IVueOne = IVue<unknown, unknown, unknown, unknown, unknown>;
export type IVueWithInstance = IVue<
  any, 
  any, 
  IVueWithInstance, 
  ComponentOptions<IVue>, 
  (event: string, ...args: any[]) => Vue
>;

export interface VueInstanceCtorMore {
  extendOptions: {
    _scopeId?: string,
    name: string,
  },
  options: {
    _scopeId?: string,
  }
}
export interface VueInstanceCtor extends VueInstanceCtorMore {
  (options: any): any,
}

interface VNodeComponentOptionInfoMore<T extends IVueOne> {
  Ctor: NonNullable<T["$vnode"]["componentOptions"]>["Ctor"] & VueInstanceCtorMore,
  _scopeId: string,
}

type VNodeComponentOptionInfo<T extends IVueOne> = Omit<NonNullable<T["$vnode"]["componentOptions"]>, "Ctor"> & VNodeComponentOptionInfoMore<T>; 
export function getVNodeInfoOf<T extends IVueOne>(vm: T) {
  return vm.$vnode;
}
export function getVNodeComponentOptionInfo<
  T extends IVueOne
>(vm: T): (VNodeComponentOptionInfo<T>) | undefined {
  return vm.$vnode.componentOptions as any;
}

export function getVueCtorInfo<T extends IVueOne>(vm: T){
  const componentOption = getVNodeComponentOptionInfo<T>(vm);
  if (componentOption) {
    return componentOption.Ctor;
  }
  return undefined;
}

interface GetScopedIdFromOptions {
  isTryFromElement: boolean,
}
export function getScopedIdFrom<T extends IVueOne>(vm: T, options: Partial<GetScopedIdFromOptions> = {}): string {
  const componentOption = getVNodeComponentOptionInfo(vm);
  if (
    componentOption &&  
    (typeof componentOption._scopeId === "string")
  ) {
    return componentOption._scopeId;
  }
  const ctorInfo = getVueCtorInfo(vm);
  if (ctorInfo) {
    if (ctorInfo.options && typeof ctorInfo.options._scopeId === "string") {
      return ctorInfo.options._scopeId;
    }
    if (ctorInfo.extendOptions && typeof ctorInfo.extendOptions._scopeId === "string") {
      return ctorInfo.extendOptions._scopeId;
    }
  }
  if (options.isTryFromElement && vm.$el) {
    const attributes = vm.$el.attributes;
    const attributeNum = attributes.length;
    const regExp = /^data-v-([0-9a-zA-Z]+)$/;
    const targetAttributeList: string[] = [];
    for (let i = 0; i < attributeNum; i ++) {
      const attributeOne = attributes[i];
      if (attributeOne.value) {
        continue;
      }
      if (regExp.test(attributeOne.name)) {
        targetAttributeList.push(attributeOne.name);
      }
    }
    return targetAttributeList.join(" ");
  }
  return  "";
}

export function getComponentNameFromOptionInfo<
  ParamOption extends ComponentOptions<Vue>
>(
  componentOption: ParamOption 
) {
  if ("componentName" in componentOption) {
    if (typeof componentOption["componentName"] === "string") {
      return componentOption["componentName"];
    }
  }
  return componentOption.name || "";
}

export function getComponentNameOf(
  componentInstance: Pick<Vue | ComponentPublicInstance, "$options"> 
) {
  return getComponentNameFromOptionInfo(componentInstance.$options);
}

export function getTargetComponentListUnder<
  ComponentInstance extends ComponentPublicInstance
>(parentVm: Vue | ComponentPublicInstance, componentName: string): ComponentInstance[] {
  const targetList: ComponentInstance[] = [];
  if (Array.isArray(parentVm.$children)) {
    parentVm.$children.forEach((oneVm) => {
      if (getComponentNameOf(oneVm) === componentName) {
        targetList.push(oneVm as ComponentInstance);
        return;
      }
      if (oneVm.$children.length) {
        const childList = getTargetComponentListUnder<ComponentInstance>(oneVm, componentName);
        childList.forEach((childVm) => {
          targetList.push(childVm);
        });
      }
    });
  }  
  return targetList;
}

export function getParentComponentUntil(
  currentVm: Vue  | ComponentPublicInstance,
  getTargetFunc: (vm: Vue  | ComponentPublicInstance) => boolean,
  maxLoopTimes = 20
): Vue  | ComponentPublicInstance | null {
  let targetVm  = currentVm.$parent;
  let loopTimes = 0;
  while(targetVm) {
    if (loopTimes > maxLoopTimes) {
      return null;
    }
    loopTimes ++;
    if (getTargetFunc(targetVm)) {
      return targetVm;
    }
    targetVm = targetVm.$parent;
  }
  return null;
}

export function getParentComponentUntilNameIs(
  currentVm: Vue  | ComponentPublicInstance,
  targetName: string,
  maxLoopTimes = 20
) {
  return getParentComponentUntil(currentVm, (vmElm) => {
    return vmElm.$options?.name === targetName;
  }, maxLoopTimes);
}

export function syncScopedWith(
  targetOne: Vue | ComponentPublicInstance | Element | null | undefined,
  srcVm: Vue  | ComponentPublicInstance
) {
  const targetElm = getElmFrom(targetOne);
  if (targetElm) {
    const srcScopeId = getScopedIdFrom(srcVm, {
      isTryFromElement: true,
    });
    if (srcScopeId) {
      srcScopeId.split(" ").forEach((one) => {
        targetElm.setAttribute(one, "");
      });
    }
  }
}

export function getElmFrom(targetOne: Vue | ComponentPublicInstance | Element | null | undefined): Element | null | undefined {
  if (targetOne) {
    if (targetOne instanceof Element) {
      return targetOne;
    }
    return targetOne.$el;
  }
  return targetOne;
}

export function getRefOf<T>(targetVm: Vue | ComponentPublicInstance, refName: string): T | undefined {
  return targetVm.$refs[refName] as any;
} 
