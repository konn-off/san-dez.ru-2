
// возвращает куки с указанным name,
// или undefined, если ничего не найдено
function getCookie(name) {
    let matches = document.cookie.match(new RegExp(
        "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
    ));
    return matches ? decodeURIComponent(matches[1]) : undefined;
}



function get_clientID(){
        var yclid;
        ym('98748423', 'getClientID', function(clientID) { 
            yclid = clientID;
        });
        return yclid;
    }


const getUtmParameter = (sParam) => {
  const url = window.location.search.substring(1);
  const urlVariables = url.split('&');

  for (let i = 0; i < urlVariables.length; i++) {
    const variables = urlVariables[i].split('=');

    if (variables[0] === sParam) {
      return variables[1]
    }
  }

};


function handleMessengerClick(messenger){
    //max_messenger
    //whatsapp
    //alert(messenger);
    if(messenger == 'whatsapp'){
        $.get("https://xn-----8kcaaiejjavmb1acem4amnaho2a2c1b6c2p.xn--p1ai/my_script/script.php",{ send_notification: 'Клик по whatsapp' }, onAjaxSuccess );
            function onAjaxSuccess(data){ 
                
            }
        
        var WZurl = "https://wa.me/79271653614?text=Здравствуйте! Отправьте это сообщение и я сразу пришлю цены на дезинсекцию тараканов и клопов. Код на скидку - "+getCookie('roistat_visit');
        window.location.href = WZurl;
    }
    if(messenger == 'max_messenger'){
        $.get("https://xn-----8kcaaiejjavmb1acem4amnaho2a2c1b6c2p.xn--p1ai/my_script/script.php",{ send_notification: 'Клик по max_messenger' }, onAjaxSuccess );
            function onAjaxSuccess(data){ 
                
            }
        var urlMAX = 'https://san-dez.ru/my_script/wappi_Max/clickMax.php?messanger=max&roistat='+getCookie('roistat_visit')+'&yclid='+get_clientID()+'&utm_term='+getUtmParameter("utm_term")+'&utm_content='+getUtmParameter("utm_content")+'&utm_medium='+getUtmParameter("utm_medium")+'&utm_campaign='+getUtmParameter("utm_campaign")+'&utm_source='+getUtmParameter("utm_source")+'&site='+window.location.hostname+'&url='+window.location.hostname+window.location.pathname+'&referrer_url='+document.referrer;
        //alert(urlMAX);
        window.location.href = urlMAX;
    }/**/
    if(messenger == 'tg_messenger'){
        $.get("https://xn-----8kcaaiejjavmb1acem4amnaho2a2c1b6c2p.xn--p1ai/my_script/script.php",{ send_notification: 'Клик по tg_messenger' }, onAjaxSuccess );
            function onAjaxSuccess(data){ 
                
            }
        var urlMAX = 'https://san-dez.ru/my_script/wappi_Max/clickMax.php?messanger=Tg&roistat='+getCookie('roistat_visit')+'&yclid='+get_clientID()+'&utm_term='+getUtmParameter("utm_term")+'&utm_content='+getUtmParameter("utm_content")+'&utm_medium='+getUtmParameter("utm_medium")+'&utm_campaign='+getUtmParameter("utm_campaign")+'&utm_source='+getUtmParameter("utm_source")+'&site='+window.location.hostname+'&url='+window.location.hostname+window.location.pathname+'&referrer_url='+document.referrer;    
        //var urlMAX = 'tel:+74994906979';
        //alert(urlMAX);
        window.location.href = urlMAX;
    }
}


$(window).load(function () {//дожидаемся полной загрузки страницы

    /*// возвращает куки с указанным name,
    // или undefined, если ничего не найдено
    function getCookie(name) {
      let matches = document.cookie.match(new RegExp(
        "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
      ));
      return matches ? decodeURIComponent(matches[1]) : undefined;
    }*/


console.log("Установлен номер визита: " + getCookie('roistat_visit'));
var roistat_visit = getCookie('roistat_visit');







/*$('.input_utm_source').val(getUtmParameter('utm_source'));
$('.input_utm_medium').val(getUtmParameter('utm_medium'));
$('.input_utm_campaign').val(getUtmParameter('utm_campaign'));
$('.input_utm_content').val(getUtmParameter('utm_content'));
$('.input_utm_term').val(getUtmParameter('utm_term'));
$('.input_referrer_url').val(document.referrer);
$('.input_url').val(window.location.hostname + window.location.pathname);
$('.roistat_visit').val(roistat_visit);
*/



 







function input_hidden_val() {
    //$('.input_utm_source').val(getUtmParameter('utm_source'));
    //$('.input_utm_medium').val(getUtmParameter('utm_medium'));
    //$('.input_utm_campaign').val(getUtmParameter('utm_campaign'));
    //$('.input_utm_content').val(getUtmParameter('utm_content'));
    //$('.input_utm_term').val(getUtmParameter('utm_term'));
    //$('.input_referrer_url').val(document.referrer);
    //$('.input_url').val(window.location.hostname + window.location.pathname);
    //$('.roistat_visit').val(roistat_visit);
    var yclid = get_clientID(); 
    if(roistat_visit==''){
        location.reload();
    }
    //$('.input_yclid').val(yclid);
    //$('.input_referrer_url').val(document.referrer);
    //$('.input_url').val(window.location.hostname+window.location.pathname);
        
        //alert(roistat_visit);
    $.ajax({
        url: 'https://xn-----8kcaaiejjavmb1acem4amnaho2a2c1b6c2p.xn--p1ai/my_script/visits/insert.php',         /* Куда пойдет запрос */
        method: 'get',             /* Метод передачи (post или get) */
        //dataType: 'html',          /* Тип данных в ответе (xml, json, script, html). */
        data: {
            roistat_visit: roistat_visit,
            utm_term: getUtmParameter("utm_term"),
            utm_content: getUtmParameter("utm_content"),
            utm_medium: getUtmParameter("utm_medium"),
            utm_campaign: getUtmParameter("utm_campaign"),
            utm_source: getUtmParameter("utm_source"),
            yclid: yclid,
            referrer_url: document.referrer,
            site: window.location.hostname,
            url: window.location.hostname+window.location.pathname
        },/* Параметры передаваемые в запросе. */
        success: function(data){   /* функция которая будет выполнена после успешного запроса.  */
                var urlMAX = 'https://san-dez.ru/my_script/wappi_Max/clickMax.php?roistat='+roistat_visit+'&yclid='+get_clientID()+'&utm_term='+getUtmParameter("utm_term")+'&utm_content='+getUtmParameter("utm_content")+'&utm_medium='+getUtmParameter("utm_medium")+'&utm_campaign='+getUtmParameter("utm_campaign")+'&utm_source='+getUtmParameter("utm_source")+'&site='+window.location.hostname+'&url='+window.location.hostname+window.location.pathname+'&referrer_url='+document.referrer;
                //window.location.href = urlMAX;

                //alert(data);            /* В переменной data содержится ответ от index.php. */
        }
    });
    
    /*var urlWZ = 'https://wa.me/79271653614?text=Здравствуйте! Отправьте это сообщение и я сразу пришлю цены на дезинсекцию тараканов и клопов. Код на скидку - '+roistat_visit;
    $('#but_wz,#but_wz2,#but_wzz a').attr('href',urlWZ);*/
    //window.location.href = urlWZ;
    //$('[href="https://t.me/seembol1_bot"]').attr('href',$('[href="https://t.me/seembol1_bot"]').attr('href')+'?start='+yclid);
}
    
setTimeout(input_hidden_val, 3000);


$('#but_wzz a').on('click', function(re){
    re.preventDefault();
    $('#bg_popup, #form_messenger').fadeIn();
});

$('#bg_popup').on('click', function(){
    $('#bg_popup, #form_messenger').fadeOut();
});

$('#button_send_Max').on('click', function(re){
    re.preventDefault();
    var urlMAX = 'https://san-dez.ru/my_script/wappi_Max/clickMax.php?roistat='+roistat_visit+'&yclid='+get_clientID()+'&utm_term='+getUtmParameter("utm_term")+'&utm_content='+getUtmParameter("utm_content")+'&utm_medium='+getUtmParameter("utm_medium")+'&utm_campaign='+getUtmParameter("utm_campaign")+'&utm_source='+getUtmParameter("utm_source")+'&site='+window.location.hostname+'&url='+window.location.hostname+window.location.pathname+'&referrer_url='+document.referrer;
    alert(urlMAX);
    window.location.href = urlMAX;
});

function Wz_href() {
    var urlWZ = 'https://wa.me/79271653614?text=Здравствуйте! Отправьте это сообщение и я сразу пришлю цены на дезинсекцию тараканов и клопов. Код на скидку - '+roistat_visit;
    //$('#but_wz').attr('href',urlWZ);
    window.location.href = urlWZ;
}

//setTimeout(Wz_href, 4000);




/*Подмена заголовков
if(getUtmParameter('utm_content')==5463845112){//Дезинсекция тараканов
    $('.title_offer span').html('Дезинсекция и Дезинфекция тараканов. Уничтожим тараканов горячим/холодным туманом.');
}
if(getUtmParameter('utm_content')==5463845113){//Обработка от тараканов
    $('.title_offer span').html('Дезинфекция и обработка от Тараканов горячим/холодным туманом.');
}
if(getUtmParameter('utm_content')==5463845114){//Уничтожение тараканов
    $('.title_offer span').html('Травля тараканов. Уничтожим тараканов профессиональными и безопасными препаратами.');
}
if(getUtmParameter('utm_content')==5463845117){//Отравить тараканов
    $('.title_offer span').html('Потравим Тараканов горячим/холодным туманом.');
}
*/














})



