import dotenv from 'dotenv';

const enviroment = process.env.ENV || 'qa';

dotenv.config({
    path:`.env.${enviroment}`
})

export const config ={
    baseUrl : process.env.BASE_URL,
    usename: process.env.USERNAME1,
    password: process.env.PASSWORD

}

//$env:ENV='dev'; npx playwright test