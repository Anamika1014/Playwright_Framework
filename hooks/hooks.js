import{test} from '@playwright/test';
import console from 'node:console';
import { logger } from '../utils/loggerUtils';
import { config } from '../config/envConfig';

test.beforeAll(async ({})=>{
    logger('Execution Started');
})

test.beforeEach(async ({page})=>{
    logger("Lanching the URL");
    await page.goto(config.baseUrl);
   

})

test.afterEach(async ({page},testInfo)=>{
    if(testInfo.status != testInfo ){
        await page.screenshot({
            path:`screenshots/${testInfo.title}.png`
        })
    }
})

test.afterAll(async ()=>{
    logger('test ended');
})