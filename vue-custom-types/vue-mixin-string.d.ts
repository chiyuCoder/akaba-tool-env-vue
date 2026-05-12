declare module "vue" {
  interface ComponentCustomProperties {
    stringVal(text: any, nullText?: string): string,
    stringNotEmptyVal(text: any, nullText?: string): string,
  }
}
