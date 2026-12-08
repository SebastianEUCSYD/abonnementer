import { Subscription } from "./models/class_Subscription.js";
import { SubscriptionList } from "./models/class_SubscriptionList.js";
import { ListView } from "./views/class_ListView.js";
import { SubscriptionController } from "./controllers/class_SubscriptionController.js";


const model = new SubscriptionList();
const view = new ListView();
new SubscriptionController(model, view);