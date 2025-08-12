const generator =require ('generate-password');
function generateRandomPassword(){
    const password=generator.generate({
        Length:10,
        number:true,
        symbols:true,
        uppercase:true,
        lowercase:true
    });
    console.log('Generate password:',password);
}
generateRandomPassword();