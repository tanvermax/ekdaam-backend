import { Router } from "express";
import { OrderRoute } from "../modules/order/OrderCart.route.js";
export const router = Router();
const moduleRoutes = [
    {
        path: "/orders",
        route: OrderRoute
    },
];
moduleRoutes.forEach((route) => {
    {
        router.use(route.path, route.route);
    }
});
//# sourceMappingURL=index.js.map