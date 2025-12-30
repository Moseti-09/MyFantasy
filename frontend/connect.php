<?php
    $userName = &_POST['userName'];
    $email = &_POST['email'];
    $password = &_POST['password'];

    //database connection
    $conn = new mysqli('localhost','root','','test');
    if($conn->connect_erroe){
        die('Connection Failed :'.$conn->connect_error);
    }else{
        $stmt = $conn->prepare("insert into registration(userName, email, password)
        vales(?,?,?)");
        $stmt->bind_param("sss",$userName,$email,$password);
        &stmt->execute();
        echo "registration successfully...";
        $stmt->close();
        $conn->close();
    }
?>