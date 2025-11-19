window.Validations = (function(){
  function isEmail(v){ return /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i.test(String(v).toLowerCase()) }
  function minLen(v,n){ return String(v||'').length >= n }
  return {isEmail,minLen}
})();
