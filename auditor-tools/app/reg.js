/* Registrazione di Auditor Tools: invia solo nome, cognome ed email al modulo Brevo.
   Le sedute e le statistiche NON vengono mai inviate: restano nel dispositivo.
   Finché il modulo Brevo non è collegato (action vuota), la registrazione resta in attesa
   solo su questo dispositivo e parte da sola alla prima apertura dopo il collegamento. */
window.AT_REG={
  // Modulo Brevo "Auditor Tools – registrazioni" (lista #4, doppio opt-in)
  // Un modulo Brevo per lingua: email di conferma e pagina di arrivo nella lingua di chi si registra.
  // Se manca il modulo di una lingua si usa quello italiano.
  actions:{
    it:"https://304efd88.sibforms.com/serve/MUIFABsPfpf6-c9l9WqXLknDrPHgyBIFk4kWuqfrZB3LlEZH3uwywJw-qpf8YbKJW5NeFCHFHOvpHDKXIssx5fHY2fMALSn94HS9DaXMTCErhzSFD5ZZ8eXgdYXtI5bP3QxTkWiJ5JXk9NoJeJQ7uNqJpq6LVTXt_Zw2Iraj3GQNEgN6VIFZlzTGdJBWl4gOIq9qBf_fureW5T_mqw==",
    en:"",es:"",ru:""
  },
  get action(){return this.actions.it;},
  actionFor(lang){return this.actions[lang]||this.actions.it;},
  fields:{first:"NOME",last:"COGNOME",email:"EMAIL"},
  key:"at-reg",
  isDone(){try{return !!JSON.parse(localStorage.getItem(this.key));}catch(e){return false;}},
  info(){try{return JSON.parse(localStorage.getItem(this.key));}catch(e){return null;}},
  save(o){try{localStorage.setItem(this.key,JSON.stringify(o));}catch(e){}},
  async post(first,last,email,lang){
    const fd=new FormData();
    fd.append(this.fields.first,first);fd.append(this.fields.last,last);fd.append(this.fields.email,email);
    fd.append("email_address_check","");fd.append("locale",lang==="it"?"it":"en");fd.append("html_type","simple");
    const a=this.actionFor(lang),url=a+(a.indexOf("?")<0?"?":"&")+"isAjax=1";
    await fetch(url,{method:"POST",body:fd,mode:"no-cors"});
  },
  async send(first,last,email,lang){
    if(this.action){await this.post(first,last,email,lang);this.save({at:Date.now(),first,last});}
    else this.save({at:Date.now(),first,last,pending:{email,lang}});
  },
  // L'utente ha cliccato il link di conferma nell'email (redirect Brevo a ?confermato=1)
  confirm(){const i=this.info()||{at:Date.now()};i.confirmed=true;this.save(i);},
  isConfirmed(){const i=this.info();return !!(i&&i.confirmed);},
  // Invia una registrazione rimasta in attesa, se ora il modulo è collegato
  async flush(){
    const i=this.info();
    if(!i||!i.pending||!this.action)return;
    try{await this.post(i.first,i.last,i.pending.email,i.pending.lang);this.save({at:i.at,first:i.first,last:i.last,confirmed:i.confirmed});}catch(e){}
  }
};
