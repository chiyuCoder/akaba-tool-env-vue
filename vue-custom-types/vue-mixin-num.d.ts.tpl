
declare module "vue" {
  type T = "-";
  interface ComponentCustomProperties {
    fixedVal(text: any, saveNum?: number, nanText?: string): string,
    floatNum<U>(text: any, saveNum?: number, nanText?: U): number | NonNullable<U> | T,
    floatVal<U>(text: any, nanText?: U): number | NonNullable<U> | T,
    intVal<U>(text: any, nanText?: U): number | NonNullable<U> | T,
  }
}
