cd backend

> npm init -y
> npm install bcrypt cookie-parser cors dotenv express zod jsonwebtoken mongoose resend 
> npm install -D @types/bcrypt @types/cookie-parser @types/cors @types/express @types/jsonwebtoken ts-node-dev typescript
> create .nvmrc (and set the node version --> 18.18.2)
> npx tsc --init (let typscript compiler knows which version we need to compile to) 
{
"target": "es2020", 
"rootDir": "./src" (all the ts we want to compile live here), "outDir": "./dist" (the folder that compiled ts being save into),
"exclude": ["node_modules"] (do not want node_modules to be compiled by ts),
"module": "CommonJS",
// "verbatimModuleSyntax": true (comment out),
}