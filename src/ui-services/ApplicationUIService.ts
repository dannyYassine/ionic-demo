export class ApplicationUIService {
    getRootPageElement(): HTMLElement {
        return document.querySelector('#app-root')!;
    }

    getTabsPageElement(): HTMLElement {
        return document.querySelector('#tabs-page')!;
    }
}

export default new ApplicationUIService();