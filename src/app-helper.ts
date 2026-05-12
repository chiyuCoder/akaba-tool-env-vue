import {
  ref
} from "vue";
import { 
  type CombinedVueInstance
} from "vue/types/vue";

export const appUpdateKey = ref(1);

type CurrentApp = CombinedVueInstance<
  Vue,
  object,
  object,
  object,
  Record<keyof object, any>,
  Record<string, any>
>;

let currentApp: null | CurrentApp = null;

export function setCurrentApp(app: CurrentApp) {
  currentApp = app;
}

export function getCurrentApp(): CurrentApp | null {
  return currentApp;
}
/**
 * @description
 * <br/>-- 注意: 此函数需要调用者自行保证其内部的正确。
 * 即一定要确保本函数是在调用过setCurrentApp之后调用的
 */
export function getCurrentAppSure(): CurrentApp {
  return currentApp!;
}

export function enforceUpdateVm<T extends { $forceUpdate: () => void }>(vm:T  & { children?: T[]  } ) {
  vm.$forceUpdate();
  if (vm.children?.length) {
    vm.children.forEach((item) => {
      enforceUpdateVm(item);
    });
  }
}

export function enforceUpdateApp() {
  appUpdateKey.value ++;
}
