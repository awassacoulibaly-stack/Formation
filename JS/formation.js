//function afficher_bonjour(){
   // var nom =document.getElementById("nom").value ;
    //alert  ( "bonjour"+'+ nom ) ;
//}

   // const fruit =["pomme","banane","fraise","mangue"];
        
//////    console.log("fruit:" + fruits[i]);}
//}
    //let moi=prompt(ajouter un fruit)
    //fruit.push["ananas"];
    //fruit.pop["pomme"];
    //for(let i=0; i<fruit.length; i++ ){
      //  console.log(fruit[i])
   // }

// function afficher_cours(){
//     const cours =["HTML","CSS","JS"];
//     let p=document.getElementById("liste");
//    // let s=document.querySelector(ul);
//     let  li=p.createElement("li");
//     for(let i=0.; i<cours.length ;i ++){
//     li.textcontent=cours[i];
// }
//    cours.appendChild(li);
// }
       function  afficher_bonjour(){
         alert('bonjour' + 'nom');

       }



function afficher_cours(){
    const cours =["HTML","CSS","JS"];
    let ul=document.getElementById("liste");
   // ul.innerHTML="bonjour";   changer le button affichercours en bonjour 
   for(let i=0; i< cours.length; i++){
       let li = document.createElement("li"); // pour creer les li
       li.textContent=cours[i]; //ajouter les cours sur la page
       alert(cours[i]);    //pour afficher les cours
       ul.appendChild(li);  // pour mettre les balise <li> lister les cours 
    }

 }
         function changer(){
            let k  =document.querySelector('p');
            k.innerHTML=" nous faisons un tp de devweb";
            k.style.color="red";
            k.style.background=Black;

         }
         
         function modifier(){
            let z =document.querySelector('p');
            z.innerHTML=" Bonsoir Abdourahmane";
         }
         function modifierchamp(){
            let a = document.getElementById('awc');
            a.textContent="l'examen est repousser pour l'instant";
            a.innerHTML=" <strong> lexamen est repousser pour linstant </strong> ";
         }
         function changeimage(){
            let i=document.getElementById('ma');
            i.setAttribute('src','../IMG/WhatsApp Image 2025-11-21 à 22.24.30_ed412200.jpg');
         }
         function ajouter(){
            let a=document.getElementById('moi');
            let b=document.createElement('p');
            b.textContent= 'ajouter un paragraph';
            a.appendChild(b);
           
         }
         function changer_titre(){
            let e=document.getElementById('d');
            e.innerHTML=" <strong> Le rêve d'une développeuse </strong>";

         }
         function Amina(){
            let i =document.getElementById('soi');
            i.style.background='beige';

         }
         function coul(){
            let o =document.getElementById('f');
            o.style.color='blue';

         }
         function wassa(){
            document.getElementById('t').innerHTML="Tu veux devenir meilleur, tu es au bon endroit  <br> Soif de coder <em>let's go</em> <br> Tu veux etudier car tu es ambitieuse. <br> Tu veux reussir dans la vie : <em> A vos marques, prêt, codez !</em> ";
         }
         function m(){
            let r =document.getElementById('inp').value;
            alert(r + ' bienvenue dans la formation devweb');
           
           
         }
         function theme(){
            let body = document.body;
            let button = document.getElementById('themeButton');
            body.classList.toggle('dark-mode');  // Toggle between dark mode and light mode
            if(body.classList.contains('dark-mode')){
                button.textContent = "Mode clair";
            } else {
                button.textContent = "Mode sombre";
            }
         }