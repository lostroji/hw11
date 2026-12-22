import { renderItems, retryFetchData } from "./ui-renders.js";
import { formListenerSetup, confirmationsBtnListeners, submitAddFormBtnListeners, ulDelegation, addModeSetup } from "./ui-listeners.js";
const tripEndPoint = "trips";
retryFetchData(tripEndPoint);
renderItems(tripEndPoint).then();
confirmationsBtnListeners(tripEndPoint);
formListenerSetup(tripEndPoint);
submitAddFormBtnListeners(tripEndPoint);
ulDelegation(tripEndPoint);
addModeSetup();
//# sourceMappingURL=trips.js.map