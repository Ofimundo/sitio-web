<?php 
    $entrada = "";
    if(isset($_POST["entrada"])){
        $entrada  = "Enviaste: " . $_POST["entrada"];
    } 
?>

<html>
    <head>
        <title>Punto Ético - Ofimundo</title>
        <meta charset="UTF-8">
        <meta name="description" content="Ofimundo">
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">        
        <link rel="icon" type="image/png" href="images/icon.png" sizes="16x16">                                
        <script src="assets/jquery-3.5.1.min.js"></script>
        <script src="assets/bootstrap-4.5.3/js/bootstrap.min.js"></script>                      

        <!--<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery-modal/0.9.1/jquery.modal.min.js"></script>-->
        <!--<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/jquery-modal/0.9.1/jquery.modal.min.css" />-->

        <script data-require="jquery" data-semver="3.0.0" src="js/jquery.js"></script>        
        <link data-require="font-awesome@*" data-semver="4.5.0" rel="stylesheet" href="css/font-awesome.css" />        
        <link href="assets/bootstrap-4.5.3/css/bootstrap.min.css" rel="stylesheet"> 
        
        <link href="css/style.css" rel="stylesheet"> 
        <script src="https://www.google.com/recaptcha/api.js" async defer></script>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-M0R2NTMH77"></script>
        <script>
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-M0R2NTMH77');
        </script>
    </head>
    <body class="bg-light" style="background-color:#f4f8fa">

    <!-- Button trigger modal -->
    <button id="btnResponseModal" type="button" class="btn btn-primary" data-toggle="modal" data-target="#responseModal" style="display: none;">
    Mensaje
    </button>

    <!-- Modal -->
    <div class="modal fade" id="responseModal" tabindex="-1" role="dialog" aria-labelledby="responseModalLabel" aria-hidden="true">
    <div class="modal-dialog" role="document">
        <div class="modal-content">
        <div class="modal-header">
            <h5 class="modal-title" id="responseModalLabel">Importante</h5>            
        </div>
        <div class="modal-body">
            <p>Tu Denuncia de Actividades Sospechosas fue recibida con éxito, esta denuncia tiene una fecha de respuesta de un máximo de 48 horas hábiles.</p>
            <p>Te recordamos que debes guardar el/los archivo/s adjunto/s por motivos de ser requeridos en otras instancias si corresponde.</p>
        </div>
        <div class="text-center modal-footer">
            <div class="col-12 text-center">
                <button type="button" class="btn btnPrimario" data-dismiss="modal" onclick="window.location.href = 'index.php';">Aceptar</button>
            </div>            
        </div>
        </div>
    </div>
    </div>


    <div class="container">
        <br/>
        <div class="jumbotron col-md-12" style="background-color:#ffffff">
            <div class="text-left">
                <a href="https://www.ofimundo.cl"><img src="images/logo_opt.png" alt="Ofimundo"></a>
            </div>
            <?php
            if(isset($_GET["enviado"])){
                if($_GET["enviado"] == "OK"){      
                    //echo '<br/>';      
                    //echo '<div class="alert alert-success">OK</div>';
                    echo    '<script type="text/javascript">                                
                                $("#btnResponseModal").click();
                            </script>';
                }else{
                    echo '<br/>';
                    echo '<div class="alert alert-warning">'. $_GET["mensaje"] .'</div>';
                }            
            }
            ?>

            
            

            <div class="py-5 text-justify">                
                <h1>DENUNCIA ACTIVIDADES SOSPECHOSAS</h1>
                <p class="lead">Este formulario de denuncia de actividades sospechosas, reñidas con la ética o que incumplen nuestra "Política de cumplimiento contra el soborno y la corrupción", será tratado con la mas absoluta confidencialidad y el rigor correspondiente. Si bien tus datos de contacto no son obligatorios, sí puede ser muy importante disponer de ellos, por lo que agradeceríamos puedas facilitárnoslos.</p>
            </div>

            <div class="row">
                <div class="col-md-12 order-md-1">          
                <form class="needs-validation" novalidate="" action="correo.php" method="POST" enctype="multipart/form-data"> 
                    <div class="row">
                    <div class="col-md-6 mb-3">
                        <label for="nombre">Nombre</label>
                        <input type="text" class="form-control" id="nombre" name="nombre" placeholder="Tu Nombre" value="">
                        <div class="invalid-feedback">
                        Ingrese un nombre válido
                        </div>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label for="apellidos">Apellidos</label>
                        <input type="text" class="form-control" id="apellidos" name="apellidos" placeholder="Tu Apellido" value="">
                        <div class="invalid-feedback">
                        Ingrese un apellido válido
                        </div>
                    </div>
                    </div>

                    <div class="row">
                    <div class="col-md-6 mb-3">
                        <label for="rut">RUT</label>
                        <input type="text" class="form-control" id="rut" name="rut" placeholder="11111111-K" oninput="checkRut(this)">
                        <div class="invalid-feedback">
                        Ingrese un rut válido (Ej: 12444555-K)
                        </div>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label for="telefono">Teléfono</label>
                        <input type="tel" class="form-control" id="telefono" name="telefono" placeholder="+56999999999" minlength="9"  pattern="+[0-9]{11}">
                        <div class="invalid-feedback">
                        Ingrese un teléfono válido
                        </div>
                    </div>
                    </div>

                    <div class="mb-3">
                    <label for="email">Email <span class="text-muted">(*)</span></label>
                    <input type="email" class="form-control" id="email" name="email" placeholder="tu@correo.com" required>
                    <div class="invalid-feedback">
                        Ingrese un correo válido
                    </div>
                    </div>

                    <h2>Denuncia</h2>

                    <div class="mb-3">
                    <label for="motivo">Motivo <span class="text-muted">(*)</span></label>
                    <input type="text" class="form-control" id="motivo" name="motivo" placeholder="Ej: Cohecho..." required>
                    <div class="invalid-feedback">
                        Ingrese un motivo
                    </div>
                    </div>

                    <div class="row">                    
                    <div class="col-md-6 mb-3">
                    <label for="denunciado">¿A quién denuncias? <span class="text-muted">(*)</span></label>
                    <input type="text" class="form-control" id="denunciado" name="denunciado" placeholder="Nombre y Apellido Denunciado" required>
                    </div>


                    <?php                        
                        $hoy = getdate();
                        $date = date_create($hoy["mday"]."-".($hoy["mon"] < 10 ? '0'.$hoy["mon"] : $hoy["mon"])."-".$hoy["year"]);
                        //date_sub($date,date_interval_create_from_date_string("18 years"));                                                                        
                        $fecha_maxima = date_format( $date, "Y-m-d");
                        ?>
                    <div class="col-md-6 mb-3">
                    <label for="fecha">Fecha <span class="text-muted">(*)</span></label>                    
                    <input type="date" class="form-control" id="fecha" name="fecha" max="<?php echo $fecha_maxima ?>" required>
                    </div>
                    </div>
                    
                    <div class="md-3">
                        <label for="reclamo">Exposición y fundamento del reclamo <span class="text-muted">(*)</span></label>
                        <textarea id="reclamo" name="reclamo" class="form-control" required></textarea>
                    </div>
                    <br/>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label for="adjunto">Adjunta archivos</label>
                            <input type="file" class="form-control" id="adjunto" name="adjunto" accept=".pdf,.jpg,.png,.doc,.docx, .xls, .xlsx, .mov, .mp4" style="height:44px;"/>                            
                        </div>
                    </div>
                    <br/>
                    <div class="row">
                        <div class="col-md-12">
                            <label>Si tienes evidencia ingrésala y súbelas en formato digital (escaneadas,  fotografiadas o video). El peso máximo debe ser de 1 MB y el formato (.pdf,.jpg,.png,.doc,.docx, .xls, .xlsx, .mov, .mp4)</label>                    
                        </div>    
                    </div>

                    <br/>
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <div class="g-recaptcha" data-sitekey="6LeGCG8aAAAAAK9cVydLfJzaG3-zO7f4kluopvK4"></div>
                        </div>                        
                    </div> 
                    <hr class="mb-4">
                    <button class="btn btn-lg btn-block btnSecundario" type="submit" >Enviar</button>
                </form>
                </div>
            </div> 
        </div>
    </div>

    
    <!-- Bootstrap core JavaScript
    ================================================== -->
    <!-- Placed at the end of the document so the pages load faster -->
    <script src="https://code.jquery.com/jquery-3.2.1.slim.min.js" integrity="sha384-KJ3o2DKtIkvYIK3UENzmM7KCkRr/rE9/Qpg6aAZGJwFDMVNA/GpGFF93hXpG5KkN" crossorigin="anonymous"></script>
    <script>window.jQuery || document.write('<script src="../../assets/js/vendor/jquery-slim.min.js"><\/script>')</script>
    <script src="../../assets/js/vendor/popper.min.js"></script>
    <script src="../../dist/js/bootstrap.min.js"></script>
    <script src="../../assets/js/vendor/holder.min.js"></script>
    <script>
      // Example starter JavaScript for disabling form submissions if there are invalid fields
      (function() {
        'use strict';

        window.addEventListener('load', function() {
          // Fetch all the forms we want to apply custom Bootstrap validation styles to
          var forms = document.getElementsByClassName('needs-validation');

          // Loop over them and prevent submission
          var validation = Array.prototype.filter.call(forms, function(form) {
            form.addEventListener('submit', function(event) {
              if (form.checkValidity() === false) {
                event.preventDefault();
                event.stopPropagation();
              }
              form.classList.add('was-validated');
            }, false);
          });
        }, false);
      })();
    </script>    
    <script src="js/puntoetico.js"></script>
</body>    
</html>