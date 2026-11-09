<?php
    use PHPMailer\PHPMailer\PHPMailer;
    use PHPMailer\PHPMailer\Exception;
    use PHPMailer\PHPMailer\SMTP;

    require 'phpmailer/Exception.php';
    require 'phpmailer/PHPMailer.php';
    require 'phpmailer/SMTP.php';

    function limpiarTexto($string)
    {
        $string = trim($string);
        $string = stripslashes($string);
        $string = htmlspecialchars($string);
        return $string;
    }

    function limpiarTextoHTML($html){
        $html  = htmlentities($html);
        return html_entity_decode($html);
    }
    
    if(isset($_POST['g-recaptcha-response'])) {                    
        $secret = '6LeGCG8aAAAAAC4PQGdcy3K8VC1owNOK1vr6FCXG';            
        $captcha = $_POST['g-recaptcha-response'];

        $response = file_get_contents("https://www.google.com/recaptcha/api/siteverify?secret=" . $secret . "&response=" . $captcha);			
        $arr = json_decode($response, TRUE);			
        if($arr['success'])
        {
            echo '<h2>Thanks</h2>';
        } else {
            header('Location: index.php?enviado=no&mensaje=CAPTCHA NO VÁLIDO');
            
            exit;
        }
    }
    
    if(!isset($_POST["email"])){
        header('Location: index.php?enviado=no');
        exit;
    }

    $plantillaHTML = '<table style="width: 600px; padding: 2px; margin: auto; overflow: hidden; border: 5px solid #bababa;">
    <tbody>
    <tr>
    <td style="padding: 0px; width: 600px;">
    <p style="font-size: 12px; text-align: right; font-family: Arial; color: #aaaaaa;">@fecha &nbsp;</p>
    <img style="padding: 0; display: block;" src="https://i.postimg.cc/fLqK2PfJ/Ofimundo-Header2.jpg" width="100%" /> <img style="padding: 0; display: block;" width="100%" />
    <p style="font-family: Arial; text-decoration: none; border-radius: 0.0em; margin: 0px 0px 0px 0px; padding: 10px 10px; color: #0e0c3c; background-color: white; font-size: 30px; text-align: center;">Ofimundo Informa</p>
    </td>
    </tr>
    <tr>
    <td style="background-color: white; width: 581px;">
    <div style="color: #34495e; margin: 4% 10% 2%; font-family: Arial; font-size: 14px; text-align: justify;"><strong>Hola @Nombre</strong></div>
    <div style="color: #34495e; margin: 4% 10% 2%; font-family: Arial; font-size: 14px; text-align: justify;">Hemos recibido tu Denuncia de Actividades Sospechosas con &eacute;xito, esta denuncia tiene una fecha de respuesta m&aacute;xima de 48 hors h&aacute;biles.</div>
    <div style="color: #34495e; margin: 4% 10% 2%; font-family: Arial; font-size: 14px; text-align: justify;">Te solicitamos por favor, guardar el/los archivo/s adjunto/s por motivos de ser requeridos en otras instancias si corresponde.</div>
    <div style="color: #34495e; margin: 4% 10% 2%; font-family: Arial; font-size: 14px; text-align: justify;">Te recordamos que este formulario de denuncia de actividades sospechosas, re&ntilde;idas con la &eacute;tica o que oncumplen nuestra "Pol&iacute;tica de cumplimiento contra el soborno y la corrupci&oacute;n", ser&aacute; tratado con la m&aacute;s absoluta confidencialidad.</div>
    <table style="padding: 10px 0px 0px 0px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; border-color: black;">
    <tbody>
    <tr style="padding: 10px 0px 0px 0px; height: 50px; width: 100%; border-width: 9px; text-align: center; border: 1px solid #BBBBBB; border-collapse: collapse; font-size: 20px; font-family: Arial;">
    <td style="width: 596.4px; border-color: black; font-family: Arial;" colspan="3"><span style="color: #000000;"><strong>Detalle de denuncia</strong></span></td>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; background-color: white; border-color: black; text-align: left; font-family: Arial;"><span style="color: #0e0c3c;"><span style="caret-color: #0e0c3c;">Nombre</span></span></th>
    <th style="width: 218px; background-color: white; border-color: black; font-family: Arial; text-align: left;"><span style="color: #0e0c3c;"><span style="caret-color: #0e0c3c;">@Nombre @Apellidos</span></span></th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">&nbsp;Rut</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">&nbsp;@Rut</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">Tel&eacute;fono&nbsp;</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">&nbsp;@telefono</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">Email&nbsp;</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">&nbsp;@Email</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">Motivo</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">@Motivo</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">&iquest;A qui&eacute;n denuncias?&nbsp;</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">@denunciado</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">Fecha</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">@fecha</th>
    </tr>
    <tr style="padding: 10px 0px 0px 0px; height: 30px; width: 100%; border-width: 9px; text-align: left; border: 1px solid #BBBBBB; border-collapse: collapse; background-color: #f0f0f0;">
    <th style="width: 186px; border-color: black; background-color: white; text-align: left; font-family: Arial;">Exposici&oacute;n y fundamento del reclamo</th>
    <th style="width: 218px; border-color: black; background-color: white; font-family: Arial; text-align: left;">@reclamo</th>
    </tr>
    </tbody>
    </table>
    <div><span style="color: #000000;">&nbsp;</span></div>
    <h4 style="padding-left: 15px;"><span style="font-size: 15px; color: #0e0c3c;"><strong><span style="font-family: Arial;">Atentamente<br />Marcelo Caceres Rojas<br />Gerente General</span></strong></span></h4>
    <h4 style="padding-left: 15px;">&nbsp;</h4>
    <img style="padding: 0px; display: block; margin-left: auto; margin-right: auto;" src="https://i.imgur.com/M3EcDSR.gif" width="25%" />
    <p style="font-family: Arial; font-size: 12px; color: #7c7c7c; text-align: center;">Este correo ha sido enviado a <a href="@email">@email</a></p>
    <div id="column_1608505576373_1" class="hse-column hse-size-6">
    <table style="border-collapse: collapse; height: 89px; width: 601px; border-spacing: 0px !important;" role="presentation" border="" cellspacing="0" cellpadding="0" bgcolor="#0e0c3c">
    <tbody>
    <tr>
    <td class="hs_padded" style="border-collapse: collapse; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 10px 20px; width: 551px;">
    <table class="hs_cos_wrapper_type_social_module" style="border-collapse: collapse; width: auto; text-align: right; border-spacing: 0px !important;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="left">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="https://www.linkedin.com/in/ofimundo/?utm_source=hs_email&amp;utm_medium=email&amp;_hsenc=p2ANqtz-_l-x476YgqLPvg-rV4n8FP5NOpp4th9WWvwhC6vJl0rfgKgY2LEikbyvZuEeQCDTUfK7FU" target="_blank" rel="noopener" data-hs-link-id="0"> &nbsp;</a>
    <div id="hs_cos_wrapper_module_16085056048514" class="hs_cos_wrapper hs_cos_wrapper_widget hs_cos_wrapper_type_module" style="color: inherit; font-size: inherit; line-height: inherit; text-align: left;" data-hs-cos-general-type="widget" data-hs-cos-type="module"><span style="color: #ffffff;"> <strong>Tu transformaci&oacute;n, nuestra pasi&oacute;n &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</strong></span></div>
    </td>
    </tr>
    </tbody>
    </table>
    </td>
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="https://www.linkedin.com/company/ofimundo" target="_blank" rel="noopener" data-hs-link-id="0"> <img style="outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; border: none; width: auto!important; height: 30px!important; vertical-align: middle;" src="https://hs-8894307.f.hubspotstarter.net/hub/8894307/hubfs/icon_linkedin.png?upscale=true&amp;height=60&amp;upscale=true&amp;name=icon_linkedin.png" height="30" /> </a></td>
    </tr>
    </tbody>
    </table>
    </td>
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="https://www.youtube.com/channel/UCWGwi_MXenYw1frO_wXAoDg/featured?utm_source=hs_email&amp;utm_medium=email&amp;_hsenc=p2ANqtz-_l-x476YgqLPvg-rV4n8FP5NOpp4th9WWvwhC6vJl0rfgKgY2LEikbyvZuEeQCDTUfK7FU" target="_blank" rel="noopener" data-hs-link-id="0"> <img style="outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; border: none; width: auto!important; height: 30px!important; vertical-align: middle;" src="https://hs-8894307.f.hubspotstarter.net/hub/8894307/hubfs/icon_youtube.png?upscale=true&amp;height=60&amp;upscale=true&amp;name=icon_youtube.png" height="30" /> </a></td>
    </tr>
    </tbody>
    </table>
    </td>
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="http://ofimundo.cl/?utm_source=hs_email&amp;utm_medium=email&amp;_hsenc=p2ANqtz-_l-x476YgqLPvg-rV4n8FP5NOpp4th9WWvwhC6vJl0rfgKgY2LEikbyvZuEeQCDTUfK7FU" target="_blank" rel="noopener" data-hs-link-id="0"> <img style="outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; border: none; width: auto!important; height: 30px!important; vertical-align: middle;" src="https://hs-8894307.f.hubspotstarter.net/hub/8894307/hubfs/icon_web.png?upscale=true&amp;height=60&amp;upscale=true&amp;name=icon_web.png" height="30" /> </a></td>
    </tr>
    </tbody>
    </table>
    </td>
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="mailto:cliente@ofimundo.cl" target="_blank" rel="noopener" data-hs-link-id="0"> <img style="outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; border: none; width: auto!important; height: 30px!important; vertical-align: middle;" src="https://hs-8894307.f.hubspotstarter.net/hub/8894307/hubfs/icon_correo.png?upscale=true&amp;height=60&amp;upscale=true&amp;name=icon_correo.png" height="30" /> </a></td>
    </tr>
    </tbody>
    </table>
    </td>
    <td style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word;">
    <table class="hs_cos_wrapper_type_social_module_single" style="border-spacing: 0 !important; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto; text-align: right;" role="presentation" width="auto" align="right">
    <tbody>
    <tr align="right">
    <td class="display_block_on_small_screens" style="border-collapse: collapse; mso-line-height-rule: exactly; font-family: Arial, sans-serif; font-size: 16px; color: #23496d; word-break: break-word; padding: 8px 8px; line-height: 1; vertical-align: middle;" valign="middle"><a style="color: #00a4bd; mso-line-height-rule: exactly; text-decoration: none !important;" href="tel:+56228104700" target="_blank" rel="noopener" data-hs-link-id="0"> <img style="outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; border: none; width: auto!important; height: 30px!important; vertical-align: middle;" src="https://hs-8894307.f.hubspotstarter.net/hub/8894307/hubfs/icon_telefono.png?upscale=true&amp;height=60&amp;upscale=true&amp;name=icon_telefono.png" height="30" /> </a></td>
    </tr>
    </tbody>
    </table>
    </td>
    </tr>
    </tbody>
    </table>
    </td>
    </tr>
    </tbody>
    </table>
    </div>
    <p style="font-family: Arial; font-size: 10px; color: #7c7c7c; text-align: center; padding-top: 3px;">Este correo ha sido generado de forma autom&aacute;tica por nuestros sistemas. <br /><strong>Por favor no lo respondas. </strong></p>
    </td>
    </tr>
    </tbody>
    </table>';
    
    try {    
        //reeplazar variables     

        $plantillaHTML =  str_replace("@Nombre", limpiarTexto($_POST["nombre"]), $plantillaHTML);
        $plantillaHTML =  str_replace("@Apellidos", limpiarTexto($_POST["apellidos"]), $plantillaHTML);
        $plantillaHTML =  str_replace("@Rut", limpiarTexto($_POST["rut"]), $plantillaHTML);
        $plantillaHTML =  str_replace("@telefono", limpiarTexto($_POST["telefono"]), $plantillaHTML);
        $plantillaHTML =  str_replace("@Email", limpiarTexto($_POST["email"]), $plantillaHTML);
        $plantillaHTML =  str_replace("@email", limpiarTexto($_POST["email"]), $plantillaHTML);
        $plantillaHTML =  str_replace("@Motivo", limpiarTexto($_POST["motivo"]), $plantillaHTML);
        $plantillaHTML =  str_replace("@denunciado", limpiarTexto($_POST["denunciado"]), $plantillaHTML);
        $plantillaHTML =  str_replace("@fecha", limpiarTexto($_POST["fecha"]), $plantillaHTML);
        $plantillaHTML =  str_replace("@reclamo", limpiarTexto($_POST["reclamo"]), $plantillaHTML);

        if(isset($_FILES["adjunto"]) && $_FILES["adjunto"]["size"] > 0)
        {
            if((($_FILES["adjunto"]["size"])/1000)/1000 > 1 ){
                throw new Exception("Lo sentimos, el archivo adjunto es mayor a 1 MB");
            }        

            $path = 'upload/' . limpiarTexto($_FILES["adjunto"]["name"]);
            move_uploaded_file(limpiarTexto($_FILES["adjunto"]["tmp_name"]), $path);  
        }

        //Instantiation and passing `true` enables exceptions
        $mail = new PHPMailer(true);

    
        //Server settings
        //$mail->SMTPDebug = SMTP::DEBUG_SERVER;                    //Enable verbose debug output
        
        //puntoetico@ofimundo.cl
        //p*etico_2021
        
        $mail->isSMTP();                                            //Send using SMTP
        $mail->Host       = 'smtp.office365.com';                   //Set the SMTP server to send through
        $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
        $mail->Username   = 'puntoetico@ofimundo.cl';                 //SMTP username
        $mail->Password   = 'p*etico_2021';                              //SMTP password
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;         //Enable TLS encryption; `PHPMailer::ENCRYPTION_SMTPS` encouraged
        $mail->Port       = 587;                                    //TCP port to connect to, use 465 for `PHPMailer::ENCRYPTION_SMTPS` above

        //Recipients
        //$mail->setFrom('caguilar@ofimundo.cl', 'Punto etico');
        $mail->SetFrom('puntoetico@ofimundo.cl', 'Punto etico', FALSE);
        $mail->addAddress('puntoetico@ofimundo.cl', 'Punto etico');                            //Add a recipient
        $mail->addAddress($_POST["email"], $_POST["nombre"] . ' ' . $_POST["apellidos"]);       //Add a recipient
        
        //$mail->addAddress('ellen@example.com');               //Name is optional
        //$mail->addReplyTo('info@example.com', 'Information');
        //$mail->addCC('cc@example.com');
        //$mail->addBCC('bcc@example.com');
        if(isset($_FILES["adjunto"]) && $_FILES["adjunto"]["size"] > 0)
        {
            //Attachments
            $mail->addAttachment($path);         //Add attachments
            //$mail->addAttachment('/tmp/image.jpg', 'new.jpg');    //Optional name
        }
        //Content
        $mail->isHTML(true);                                  //Set email format to HTML
        $mail->Subject =  limpiarTextoHTML(limpiarTexto('Denuncia recibida - Ofimundo'));
        $mail->Body    =  $plantillaHTML;//'Hola <b>'. $_POST["nombre"] .'!</b>';
        $mail->AltBody = 'Hemos recibido tu mensaje, gracias por tu información.';

        $mail->send();
        echo 'Message has been sent';    
        header('Location: index.php?enviado=OK');
    } catch (Exception $e) {
        echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
        header('Location: index.php?enviado=no&mensaje=' . $e->getMessage());
    }
?>