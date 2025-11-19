(function(){
  const LS_USERS = 'junyhel_users_v1';
  const LS_SOLICITUDES = 'junyhel_solicitudes';
  
  if(!localStorage.getItem(LS_USERS)){
    const defaultAdmin = [{
      id: 'admin-1',
      name: 'Administrador JUNYHEL',
      email: 'admin@junyhel.test',
      password: 'admin123',
      role: 'admin',
      avatarSeed: 'admin'
    }];
    localStorage.setItem(LS_USERS, JSON.stringify(defaultAdmin));
  }
  if(!localStorage.getItem(LS_SOLICITUDES)){
    localStorage.setItem(LS_SOLICITUDES, JSON.stringify([]));
  }

  window.StorageAPI = {
    getUsers: function(){ return JSON.parse(localStorage.getItem(LS_USERS)||'[]') },
    saveUsers: function(list){ localStorage.setItem(LS_USERS, JSON.stringify(list)) },
    addUser: function(user){ const list=this.getUsers(); list.push(user); this.saveUsers(list) },
    findUserByEmail: function(email){ return this.getUsers().find(u=>u.email.toLowerCase()===email.toLowerCase()) },
    getSolicitudes: function(){ return JSON.parse(localStorage.getItem(LS_SOLICITUDES)||'[]') },
    addSolicitud: function(s){ const list=this.getSolicitudes(); list.push(s); localStorage.setItem(LS_SOLICITUDES,JSON.stringify(list)) }
  }
})();
