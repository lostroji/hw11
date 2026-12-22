import { renderItems, retryFetchData } from "./ui-renders.js";
import { formListenerSetup, confirmationsBtnListeners, submitAddFormBtnListeners, ulDelegation, addModeSetup } from "./ui-listeners.js";
const bookEndPoint = "books";
retryFetchData(bookEndPoint);
renderItems(bookEndPoint).then();
confirmationsBtnListeners(bookEndPoint);
formListenerSetup(bookEndPoint);
submitAddFormBtnListeners(bookEndPoint);
ulDelegation(bookEndPoint);
addModeSetup();
//# sourceMappingURL=books.js.map