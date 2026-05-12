import {
  ref,
  type Ref
} from "vue";

export class LoadingHelper {
  private isOnLoadingRef: Ref<boolean>;
  private loadingTextRef: Ref<string>;

  constructor(initStatus?: {isOnLoading?: boolean, loadingText?: string}) {
    this.isOnLoadingRef = ref(initStatus?.isOnLoading ?? true)
    this.loadingTextRef = ref(initStatus?.loadingText || "");
  }

  public setStatus(
    isOnLoadingOrText: boolean | string,
    loadingText?: string
  ) {
    if (typeof isOnLoadingOrText === "string") {
      this.isOnLoadingRef.value = true;
      this.loadingTextRef.value = isOnLoadingOrText;
    } else {
      this.isOnLoadingRef.value = isOnLoadingOrText;
      if (typeof loadingText === "string") {
        this.loadingTextRef.value = loadingText;
      }
    }
    return this;
  }

  public showLoading(loadingText?: string) {
    return this.setStatus(true, loadingText);
  }

  public hideLoading(loadingText?: string) {
    return this.setStatus(false, loadingText);
  }

  public getIsOnLoading() {
    return this.isOnLoadingRef.value;
  }

  public getIsOn() {
    return this.getIsOnLoading();
  }

  public getLoadingText() {
    return this.loadingTextRef.value;
  }

  public getText() {
    return this.getLoadingText();
  }
}

export function useLoadingHelper(initStatus?: {isOnLoading?: boolean, loadingText?: string}) {
  return new LoadingHelper(initStatus);
}
