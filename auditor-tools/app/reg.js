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
    en:"https://304efd88.sibforms.com/serve/MUIFACWY0PGEU_GNTJSVyhayk3XynR36ZeUyMy5RzHXm8u7qrwIrjkV0YItkV6MfYVumiDqZkMtiFL5NvMfiDtG382MLb_1xTkbNPQKW_zR8_Aat19MpC9nBwNx6H63cYrUZd2uo37Iakdhb7eeCVkVHrSxUyEqvSaRPh5yl9vK3njMpMu-kgIcf3pdsznDUDpPM1Ea_Lxlg7y_Crw==",es:"https://304efd88.sibforms.com/serve/MUIFAGbjlmNopaZ6To2do0jHue7jNqQhDImjl-xy6pr2axKgoqWaOr8-rcO3QZhlcphuMiT7o8QvBsYMyyQsJtpD71GQ0m5d2X1TUQWrdQHjcWjN7J1pnxTPKVp_mAOINi1AG7farRZmvjB1hdoA3wa0Y6uj_dhYXrWt8R5xujjt555zVsisSKOTtMzGKOuAyw-9Tm-Ox-FSfGgF8w==",ru:"https://304efd88.sibforms.com/serve/MUIFAIQyLu6tSlc7jBQ9P1CMUDTMe3-I2zWFdfEaGpUZpsT_Szm0MwPjOU5FkueJClIXBHRx2UNLnSzLDJlC1yuTTTiAlckU-HjhpDwi23mv8O3x_rQ6m_ZYGyRjybh-PqV0IW7RlOyS73YrG4c6T-VU9NxRLizvjlJsTi_YveAuauCtVcZ0KiGgnx0uX7rWf3mJtGZv-W2TN1RE6A=="
  },
  get action(){return this.actions.it;},
  actionFor(lang){return this.actions[lang]||(lang==="hu"?this.actions.en:this.actions.it);}, // ungherese: modulo ed email in inglese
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
