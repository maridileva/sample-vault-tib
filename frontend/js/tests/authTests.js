/**
 * Test: POST /api/auth/login
 */
 testUtils.createTestButton("Test Login Correcto (Pepe y 12345)", async (btn) => {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'pepe', password: '12345' }) // Usamos pepe hardcodeado
    });
    
    const data = await response.json();
    testUtils.log(data);

    if (response.ok) {
        // Guardamos el token para los siguientes tests de samples
        localStorage.setItem('test_token', data.token);
        testUtils.setSuccess(btn);
    }
});

testUtils.createTestButton("Test Login - Password Incorrecto (Pepe y 123)", async (btn) => {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'pepe', password: '123' }) // Usamos pepe hardcodeado
    });
    
    const data = await response.json();
    testUtils.log(data);

    /*
    if (response.ok) {
        // Guardamos el token para los siguientes tests de samples
        localStorage.setItem('test_token', data.token);
        testUtils.setSuccess(btn);
    }
        Esto es incorrecto porque nunca va a obtener un token por ser incorrecto y no poder loguearse
    */

    if (response.status===401) {///es correcto si me dio un error 401 no autorizada
        testUtils.setSuccess(btn);
    }
});

testUtils.createTestButton("Test Login - Usuario Incorrecto (Juan y 12345)", async (btn) => {
    //intento hacer el login
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'Juan', password: '123' }) // acá iontento meter usuario juan que no existe en bbdd
    });

    
    const data = await response.json();
    testUtils.log(data);
    /*Esto es incorrecto porque nunca va a obtener un token por ser incorrecto y no poder loguearse
    if (response.ok) {
        // Guardamos el token para los siguientes tests de samples
        localStorage.setItem('test_token', data.token);
        testUtils.setSuccess(btn);
    }*/
   if(response.status===401){
    testUtils.setSuccess(btn);
   }

});

testUtils.createTestButton("Test Login - Error en la ruta del Método HTTP", async (btn) => {
    const response = await fetch('/api/auth/authentication', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'pepe', password: '123' }) // Usamos pepe hardcodeado
    });
    
    const data = await response.text(); //cambio json a text porque al no existir la ruta 
    //express me devuelve una pagina HTML con el error
    testUtils.log({status: response.status, responseText: "Not Found"});
    // error de ruta, ruta no existente 404 not found
    if (response.status===404) {
        testUtils.setSuccess(btn);
    }
});


