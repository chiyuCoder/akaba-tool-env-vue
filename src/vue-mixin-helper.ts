import {
  floatNum,
  floatVal,
  intVal,
  fixedVal,
  toShowString,
  toNotEmptyString,
  EnvHelper
} from "akaba-tool";
import Vue from "vue";
import { globalEnvHelper } from "./inner-pkg/env-helper";


export function useExtendNum<T extends string | number>(nanTextDefault: T) {
  Vue.mixin({
    methods: {
      fixedVal(text: any, saveNum: number = 2, nanText?: string): string {
        return fixedVal(text, saveNum, (nanText ?? nanTextDefault).toString());
      },
      floatNum<U>(text: any, saveNum: number = 2, nanText?: U) {
        return floatNum(text, saveNum, nanText ?? nanTextDefault);
      },
      floatVal<U>(text: any, nanText?: U) {
        return floatVal(text, nanText ?? nanTextDefault);
      },
      intVal<U>(text: any, nanText?: U) {
        return intVal(text, nanText ?? nanTextDefault);
      },
    },
  });
}

export function useExtendString(nullTextDefault: string = "-") {
  Vue.mixin({
    methods: {
      stringVal(text: any, nullText?: string): string {
        return toShowString(text, nullText ?? nullTextDefault);
      },
      stringNotEmptyVal(text: any, nullText?: string): string {
        return toNotEmptyString(text, nullText ?? nullTextDefault);
      },
    },
  });
}


export function useExtendVue<
  VueEnvHelper extends EnvHelper<string, string>
>(options?: {
  envHelper?: VueEnvHelper
}) {
  Vue.mixin({
    methods: {
      printIt(...args: any[]) {
        const envHelper = (this as any).getEnvHelper();
        if (envHelper.getCurrentIsAbleTo("printIt")) {
          console.log(...args);
        }
        return (args[args.length - 1]) as any;
      },
      updateObjectProperty<Obj,
        Key extends keyof Obj
      >(obj: Obj, keyName: Key, val: Obj[Key]) {
        const vm = this as any;
        return vm.$set(obj, keyName, val);
      },
      updateProperty(
        keyName: any,
        val: any
      ) {
        const vm = this as any;
        return vm.$set(this, keyName, val);
      },
      getEnvHelper() {
        if (options?.envHelper) {
          return options.envHelper;
        }
        return globalEnvHelper;
      },
    },
  });
}
