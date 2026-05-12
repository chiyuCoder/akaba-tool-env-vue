import {
  type EnvHelper
} from "akaba-tool";

declare module "vue" {
  interface ComponentCustomProperties {
    updateProperty<K extends keyof this>(propertyName: K, propertyValue: this[K]): void,
    updateObjectProperty<T extends object, K extends keyof T>(
      obj: T,
      propertyName: K,
      propertyValue: T[K]
    ): void,
    printIt<LastArg, ArgTuple extends unknown[]>(...args: [...ArgTuple, LastArg]): LastArg,
    getEnvHelper(): EnvHelper<string, string>
  }
}
