// Preencha este arquivo com qualquer código que você necessite para realizar a
// coleta, desde a biblioteca analytics.js, gtag.js ou o snippet do Google Tag 
// Manager. No último caso, não é necessário implementar a tag <noscript>.
// O ambiente dispõe da jQuery 3.5.1, então caso deseje, poderá utilizá-la
// para fazer a sua coleta.
// Caso tenha alguma dúvida sobre o case, não hesite em entrar em contato.

document.addEventListener('DOMContentLoaded', function() {
const FORM_ID = 'form_contato_dp6';
const FORM_NAME = 'contato_principal';
const FORM_DESTINATION = window.location.href; 
const FORM_SUBMIT_TEXT = 'ENVIAR';
const POPUP_ELEMENT = document.querySelector('.lightbox');
const PRIMEIRO_CAMPO = document.querySelector('#nome');
const FORM_ELEMENT = document.querySelector('form.contato');
const linkContato = document.querySelector('.menu-lista-contato'); 
const linkDownload = document.querySelector('.menu-lista-download'); 
const cardsConteudo = document.querySelectorAll('.card-montadoras');
let formStarted = false; 

// event click_contact &  download_pdf
    if (linkContato) {
        linkContato.addEventListener('click', function(event) {
            
            gtag('event', 'click', {
                'page_location': window.location.href, 
                'element_name': 'entre_em_contato', 
                'element_group': 'menu' 
            });
            
            console.log("Evento 'click' (Entre em Contato) disparado.");
        });
    }
    if (linkDownload) {
        linkDownload.addEventListener('click', function(event) {
            
            gtag('event', 'file_download', { 
                'page_location': window.location.href, 
                'element_name': 'download_pdf', 
                'element_group': 'menu' 
            });
            
            console.log("Evento 'file_download' disparado.");
        });
    }
// event_cards
    cardsConteudo.forEach(card => {    
        card.addEventListener('click', function(event) {  
            const nomeConteudo = card.getAttribute('data-id'); 
            gtag('event', 'click', { 
                'page_location': window.location.href, 
                'element_name': nomeConteudo, 
                'element_group': 'ver_mais'
            });
            console.log(`Evento 'click' (Ver Mais: ${nomeConteudo}) disparado.`);
        });
    });

// event form_start
if (PRIMEIRO_CAMPO) {
    function handlerNome() {
        if (PRIMEIRO_CAMPO.value.trim() !== '' && !formStarted) {
            gtag('event', 'form_start', {
                'page_location': window.location.href, 
                'form_id': FORM_ID, 
                'form_name': FORM_NAME, 
                'form_destination': FORM_DESTINATION 
            }); 
            console.log('Evento form_start disparado!'); 
            formStarted = true; 
            PRIMEIRO_CAMPO.removeEventListener('change', handlerNome);
        }
    }
    PRIMEIRO_CAMPO.addEventListener('change', handlerNome);
}

// event form_submit
if (FORM_ELEMENT) {
    FORM_ELEMENT.addEventListener('submit', function(event) {
        
        
        gtag('event', 'form_submit', {
            'page_location': window.location.href, 
            'form_id': FORM_ID, 
            'form_name': FORM_NAME, 
            'form_destination': FORM_DESTINATION, 
            'form_submit_text': FORM_SUBMIT_TEXT 
        });
        console.log('Evento form_submit disparado!');

// event view_form_sucess
        setTimeout(function() {
            if (POPUP_ELEMENT && getComputedStyle(POPUP_ELEMENT).display !== 'none') {
                gtag('event', 'view_form_success', { 
                    'page_location': window.location.href,
                    'form_id': FORM_ID,
                    'form_name': FORM_NAME
                });
                console.log('Evento view_form_success disparado!');
            }
        }, 500); 
    });
}
});

