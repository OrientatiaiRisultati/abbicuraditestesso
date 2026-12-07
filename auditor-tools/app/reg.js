/* Registrazione di Auditor Tools: invia solo nome, cognome ed email al modulo Brevo.
   Le sedute e le statistiche NON vengono mai inviate: restano nel dispositivo. */
window.AT_REG={
  // Modulo Brevo "Auditor Tools – registrazione" (doppio opt-in)
  action:"",
  fields:{first:"NOME",last:"COGNOME",email:"EMAIL"},
  key:"at-reg",
  isDone(){try{return !!JSON.parse(localStorage.getItem(this.key));}catch(e){return false;}},
  info(){try{return JSON.parse(localStorage.getItem(this.key));}catch(e){return null;}},
  async send(first,last,email,lang){
    const fd=new FormData();
    fd.append(this.fields.first,first);fd.append(this.fields.last,last);fd.append(this.fields.email,email);
    fd.append("email_address_check","");fd.append("locale",lang==="it"?"it":"en");
    if(this.action){
      const url=this.action+(this.action.indexOf("?")<0?"?":"&")+"isAjax=1";
      await fetch(url,{method:"POST",body:fd,mode:"no-cors"});
    }
    try{localStorage.setItem(this.key,JSON.stringify({at:Date.now(),first,last}));}catch(e){}
  }
};
