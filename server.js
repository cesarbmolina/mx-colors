const express = require('express');
const path = require('path');

const app = express();

app.use(express.static(__dirname+'/dist/mx-colors/browser'));
app.get('/',function(req,res){
    res.sendFile(path.join(__dirname+'/dist/mx-colors/browser/index.html'));
});

app.listen(process.env.PORT || 8080);