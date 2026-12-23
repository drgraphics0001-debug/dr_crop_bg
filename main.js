const {app,BrowserWindow}=require('electron');
const path=require('path');
app.whenReady().then(()=>{const w=new BrowserWindow({width:1280,height:800,icon:path.join(__dirname,'icon.png'),autoHideMenuBar:true});w.loadFile('index.html')});
app.on('window-all-closed',()=>app.quit());
