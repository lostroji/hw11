import {renderItems, retryFetchData} from "./ui-renders.js";
import {
    formListenerSetup,
    confirmationsBtnListeners,
    submitAddFormBtnListeners,
    ulDelegation,
    addModeSetup
} from "./ui-listeners.js";

const bookEndPoint: END_POINT = "books"


retryFetchData(bookEndPoint)

renderItems(bookEndPoint).then()

confirmationsBtnListeners(bookEndPoint)

formListenerSetup(bookEndPoint)

submitAddFormBtnListeners(bookEndPoint)

ulDelegation(bookEndPoint)

addModeSetup()