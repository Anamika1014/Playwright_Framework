import {test} from '../fixtures/pageFixtures'
import { config } from '../config/envConfig';

import '../hooks/hooks.js';

import userData from '../test_data/data.json';

test('Validate valid Login Functions', async({page, loginPage,inventory})=>{
    
    await loginPage.login(
        // userData.validUser.username,
        // userData.validUser.password
        config.usename,
        config.password
    );

    
    await inventory.menus();
    await inventory.catalogs();
    await inventory.sliders();
    await inventory.back();
    await inventory.menus();
    await inventory.logouts();

});

