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
import {
  getCurrentApp
} from "./app-helper";

getVNodeInfoOf(getCurrentApp()!);

export type {
  IVue
};

type IVueOne = IVue<unknown, unknown, unknown, unknown, unknown>;
export type IVueWithInstance = IVue<
  any, 
  any, 
  IVueWithInstance, 
  ComponentOptions<IVue>, 
  (event: string, ...args: any[]) => Vue
>;

export interface VueInstanceCtor {
  (options: any): any,
  extendOptions: {
    _scopeId?: string,
    name: string,
  },
  options: {
    _scopeId?: string,
  }
}
export function getVNodeInfoOf<T extends IVueOne>(vm: T) {
  return vm.$vnode;
}
export function getVNodeComponentOptionInfo<T extends IVueOne>(vm: T) {
  return vm.$vnode.componentOptions;
}

export function getVueCtorInfo<T extends IVueOne>(vm: T){
  const componentOption = getVNodeComponentOptionInfo(vm);
  if (componentOption) {
    return componentOption.Ctor;
  }
  return undefined;
}

export function getScopedIdFrom<T extends IVueOne>(vm: T): string {
  const componentOption = getVNodeComponentOptionInfo(vm);
  if (componentOption && "_scopeId" in componentOption) {
    return (componentOption["_scopeId"] ?? "") as string;
  }
  return  "";
}

export function getTargetComponentListUnder<
  ComponentInstance extends IVueWithInstance
>(parentVm: ComponentInstance, componentName: string): IVueWithInstance[] {
  const targetList: IVueWithInstance[] = [];
  if (Array.isArray(parentVm.$children)) {
    parentVm.$children.forEach((oneVm) => {
      if (getComponentNameOf(oneVm) === componentName) {
        targetList.push(oneVm);
        return;
      }
      if (oneVm.$children.length) {
        const childList = getTargetComponentListUnder(oneVm, componentName);
        childList.forEach((childVm) => {
          targetList.push(childVm);
        });
      }
    });
  }  
  return targetList;
}

export function getParentComponentUntil<
  ComponentInstance extends IVueWithInstance
>(
  currentVm: ComponentInstance,
  getTargetFunc: (vm: IVueWithInstance) => boolean,
  maxLoopTimes = 20
): IVueWithInstance | null {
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

export function getComponentNameFromOptionInfo<
  ParamOption extends ComponentOptions<Vue>
>(
  componentOption: ParamOption 
) {
  if ("componentName" in componentOption) {
    return (componentOption["componentName"] ?? "") as string;
  }
  return componentOption.name || "";
}
export function getComponentNameOf<
  ComponentInstance extends IVueWithInstance
>(
  componentInstance: ComponentInstance 
) {
  return getComponentNameFromOptionInfo(componentInstance.$options);
}

export function getParentComponentUntilNameIs<
  ComponentInstance extends IVueWithInstance
>(
  currentVm: ComponentInstance,
  targetName: string,
  maxLoopTimes = 20
) {
  return getParentComponentUntil(currentVm, (vmElm) => {
    getComponentNameFromOptionInfo(vmElm.$options);
    return getComponentNameOf(vmElm) === targetName;
  }, maxLoopTimes);
}

export function syncScopedWith<
  ComponentInstance extends IVueWithInstance
>(
  targetOne: ComponentInstance | Element | null | undefined,
  srcVm: ComponentInstance
) {
  const targetElm = getElmFrom(targetOne);
  if (targetElm) {
    const srcScopeId = getScopedIdFrom(srcVm);
    if (srcScopeId) {
      targetElm.setAttribute(srcScopeId, "");
    }
  }
}

export function getElmFrom<
  ComponentInstance extends IVueWithInstance
>(targetOne: ComponentInstance | Element | null | undefined): Element | null | undefined {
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
