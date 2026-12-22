import {renderItems, retryFetchData} from "./ui-renders.js";
import {
    formListenerSetup,
    confirmationsBtnListeners,
    submitAddFormBtnListeners,
    ulDelegation,
    addModeSetup
} from "./ui-listeners.js";

const roomEndPoint: END_POINT = "rooms"

retryFetchData(roomEndPoint)

renderItems(roomEndPoint).then()

confirmationsBtnListeners(roomEndPoint)

formListenerSetup(roomEndPoint)

submitAddFormBtnListeners(roomEndPoint)

ulDelegation(roomEndPoint)

addModeSetup()