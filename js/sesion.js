(function(){
  function redirectToHome(){ window.location.href='pages/inicio.html' }

  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit',function(ev){
      ev.preventDefault();
      const email=document.getElementById('email').value.trim();
      const password=document.getElementById('password').value;
      const errEl=document.getElementById('loginError');
      errEl.textContent='';
      if(!email||!password){ errEl.textContent='Complete todos los campos.'; return }
      const user=window.StorageAPI.findUserByEmail(email);
      if(!user||user.password!==password){ errEl.textContent='Usuario o contraseña incorrectos.'; return }
      sessionStorage.setItem('junyhel_session',JSON.stringify({id:user.id,name:user.name,role:user.role}));
      redirectToHome();
    });
  }

  const regForm=document.getElementById('registroForm');
  if(regForm){
    regForm.addEventListener('submit',function(ev){
      ev.preventDefault();
      const name=document.getElementById('name').value.trim();
      const email=document.getElementById('emailReg').value.trim();
      const pwd=document.getElementById('passwordReg').value;
      const pwd2=document.getElementById('passwordConfirm').value;
      const msg=document.getElementById('registroMsg'); msg.textContent='';
      if(!name||!email||!pwd||!pwd2){ msg.textContent='Complete todos los campos.'; return }
      if(!Validations.isEmail(email)){ msg.textContent='Ingrese un correo válido.'; return }
      if(!Validations.minLen(pwd,6)){ msg.textContent='La contraseña debe tener al menos 6 caracteres.'; return }
      if(pwd!==pwd2){ msg.textContent='Las contraseñas no coinciden.'; return }
      if(window.StorageAPI.findUserByEmail(email)){ msg.textContent='Ya existe un usuario con ese correo.'; return }
      const newUser={id:'u-'+Date.now(),name,email,password:pwd,role:'user',avatarSeed:Math.random().toString(36).slice(2,8)};
      window.StorageAPI.addUser(newUser);
      msg.textContent='Cuenta creada con éxito. Redirigiendo al login...';
      setTimeout(()=>window.location.href='../index.html',1200);
    });
  }
})();
