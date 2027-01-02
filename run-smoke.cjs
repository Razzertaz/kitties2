"use strict"
const {run}=require("./smoke-browser.cjs")
const {cafe,cafe2D}=require("./smoke.cjs")
const {bay,bay2D}=require("./bay-smoke.cjs")
const {garden}=require("./garden-smoke.cjs")
const {living}=require("./living-smoke.cjs")
const {toys,toys2D}=require("./toys-smoke.cjs")
const {ui}=require("./ui-smoke.cjs")
const {postcards,postcards2D}=require("./postcards-smoke.cjs")

if(process.argv.includes("--2d"))run([cafe2D,bay2D,postcards2D,toys2D],{only2D:true})
else run([cafe,cafe2D,bay,bay2D,postcards,postcards2D,garden,living,toys,toys2D,ui])
