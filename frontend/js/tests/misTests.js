testUtils.createTestButton("Test Registrar - Usuario Nuevo (Juana y 12345)", async (btn) => {
    //intento registrar
    const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'Juana'+Date.now(), password: '12345' }) 
    });

    
    const data = await response.json();
    testUtils.log(data);

   if(response.status===201){
    testUtils.setSuccess(btn);
   }

});
async function okLogin(){
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'pepe', password: '12345' }) // logueo un usuario=/= admin
    });
    const loginData = await response.json();
    return loginData.token;
}
testUtils.createTestButton("Test Seguridad - Productor accediendo a Admin", async (btn) => {
    tokenDeProductor= await okLogin()
    const responseS = await fetch('/api/admin/users',{
        method: 'GET',
        headers: { 'Content-Type': 'application/json','Authorization': `Bearer ${tokenDeProductor}` },
        
    });
    
    const data = await responseS.json();
    testUtils.log(data);
    
   if(responseS.status===403){
    testUtils.setSuccess(btn);
   }
    
});

testUtils.createTestButton("Test Eliminar Sample Dinámico",async (btn) => {
    token= await okLogin()
    const response = await fetch('/api/samples/my-samples', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    
    if(!data || data.length===0){
        testUtils.log({
            advertencia:"lista vacia, debe subir un sample primero"
        });
    }
    else{
        const id=data[0].id;
        testUtils.log({mensaje:"borrando sample id:",id});
        const dresponse= await fetch(`/api/samples/${id}`,{
            method:'DELETE',
            headers:{'Authorization':`Bearer ${token}`}
        });
        const dData=await dresponse.json();
        testUtils.log(dData);
        if(dresponse.ok){
            testUtils.setSuccess(btn);
        }
    }

});

testUtils.createTestButton("Test Subir Samples - Error por Datos Faltantes", async (btn) =>{
    const token=await okLogin()
     // Creamos un FormData
    const formData = new FormData();
    formData.append('display_name', 'Test Error');

    // Simulamos un archivo WAV (binario vacío para la prueba)
    const blob = new Blob(["Simulated Audio Content"], { type: 'audio/wav' });
    formData.append('audioFile', blob, 'DRUM_LOOP_01.wav');

    const response = await fetch('/api/samples/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
    });

    const data = await response.json();
    testUtils.log(data);
    if(response.status===400){
        testUtils.setSuccess(btn);
    }
});