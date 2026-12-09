/* مزامنة الحضور عبر Firebase — مشترك بين index.html و qr.html */
(function(){
const K='zwfb';let db=null;const q=[];
const cfg=()=>{try{return JSON.parse(localStorage.getItem(K))}catch(e){return null}};
const Z=window.ZWFB={cfg,status:'off',
 save(o){localStorage.setItem(K,JSON.stringify(o))},
 start(onData){const c=cfg();if(!c||!c.cfg||typeof firebase==='undefined')return;
  try{if(!firebase.apps.length)firebase.initializeApp(c.cfg);
   db=firebase.firestore();Z.status='connecting';
   firebase.auth().signInWithEmailAndPassword(c.email,c.pass).then(()=>{
     Z.status='on';q.splice(0).forEach(a=>Z.put(...a));
     if(onData)db.collection('att').onSnapshot(s=>s.docChanges().forEach(ch=>{
       const id=ch.doc.id,i=id.lastIndexOf('_');onData(id.slice(0,i),id.slice(i+1),(ch.doc.data()||{}).data||{})}),
       e=>{Z.status='err:'+e.code});
   }).catch(e=>{Z.status='err:'+(e.code||e.message)})
  }catch(e){Z.status='err:'+e.message}},
 put(cls,ym,sid,d,v){if(Z.status!=='on'){if(cfg())q.push([cls,ym,sid,d,v]);return}
  const val=v?v:firebase.firestore.FieldValue.delete();
  db.collection('att').doc(cls+'_'+ym).set({data:{[sid]:{[d]:val}}},{merge:true}).catch(e=>{Z.status='err:'+e.code})}
};})();
