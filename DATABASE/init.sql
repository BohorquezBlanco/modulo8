CREATE TABLE usuarios (
   id INT AUTO_INCREMENT PRIMARY KEY, 
   nombre VARCHAR(100),
   apellido VARCHAR(100),
   ciudad VARCHAR(100),
   fotografia TEXT,
   formacion_academica JSON 
);

INSERT INTO usuarios (
   nombre,
   apellido,
   ciudad,
   fotografia,
   formacion_academica
)
VALUES
(
   'Alexander Samuel',
   'Bohorquez Blanco',
   'Cochabamba',
   'https://scontent.fcbb2-1.fna.fbcdn.net/v/t39.30808-6/529780321_2847278575661259_3257293774005139507_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=CZunzvpb3dIQ7kNvwETGdH4&_nc_oc=AdqD7U_33USmpqJKV4X1Kwyga6jBiKxzJ8-C6XnrXPN5NwzrusA5YF43AdHEhWSizgaPmmMsVyI8n2Uuqeu3sdGE&_nc_zt=23&_nc_ht=scontent.fcbb2-1.fna&_nc_gid=ALxLr6W1O3SK2oEpFJTSMw&_nc_ss=7b2a8&oh=00_Af6UeLun4zhq8IqC5FfFhEzMAxNzYjnSScY5WwYGOAAXBQ&oe=6A0F02FC',
   '[
      "Lic. Administración de Empresas",
      "Tec. Sup. Sistemas Informaticos",
      "Ingeniero en Sistemas"
   ]'
);