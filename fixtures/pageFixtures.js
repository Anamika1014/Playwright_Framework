import {test as base} from '@playwright/test'
import { LoginPage } from '../pages/loginPage';
import { Inventroy } from '../pages/inventory';

export const test = base.extend({
    loginPage : async({page},use)=>{
        await use(new LoginPage(page));
    },
    inventory:async({page},use)=>{
        await use(new Inventroy(page));
    }
});