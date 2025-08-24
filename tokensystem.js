function SendEmailToFormFiller(){
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var startRow = 2;
  var numRows = sheet.getLastRow()-1;
  var dataRange = sheet.getRange(startRow,1,numRows,sheet.getLastColumn());
  var data = dataRange.getValues();
  data.sort(function(a,b){
  if (a[5]==b[5]){
    if(a[2]==b[2]){
      if(a[3]==b[3]){
      return new Date(a[0])- new Date(b[0]);
    }
    else{
      return b[3] - a[3];
    }
    }else{
      return a[2].localeCompare(b[2]);
    }}
    else{
      return a[5].localeCompare(b[5]);
    }});
      var j=0;
      var j1=0;
      var startTime1 = new Date();
      startTime1.setHours(10,0,0);
      var startTime11 = new Date();
      startTime11.setHours(10,0,0);
     for(var i=0;i<data.length;i++){
      var timestamp = data[i][0];
      var location = data[i][5];
      var endTime1 = new Date(startTime1.getTime()+30*60000);
      var timeSlot = startTime1.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'})+"-"+ endTime1.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'});
      var endTime11 = new Date(startTime11.getTime()+30*60000);
      var timeSlot1 = startTime11.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'})+"-"+ endTime11.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'});
      if(data[i][2]=="Female"){
      if(j<3 && data[i][5]== "Andheri East"){
        var token = j+1;
        j++;
        startTime1 = endTime1;
        var name =  data[i][1];
        var location = data[i][5];
        var emailaddress = data[i][4];
        var subject = "Token numbers for Appointments";
        var message ="Dear" +" "+ name +"," + "\nThe token number for your requested appointment is"+ " "+  token + "."+"\nYou can consult doctor from"+" "+  timeSlot+"."+"\nBelow link includes our branch address"+" " + "https://maps.app.goo.gl/orSzvBYcPD6gngas8."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
         var sorry = "Dear"+" "+ name +"\nSorry to inform you that your appointment cannot be scheduled for today [all slots are filled]."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
        MailApp.sendEmail(emailaddress,subject,message);}
        else if (j>=3 && data[i][5]=="Andheri East"){
          MailApp.sendEmail(emailaddress,subject,sorry);
        }}
        if(data[i][2]=="Male"){
          if(j1<3 && data[i][5]== "Andheri East"){
        var token = j1+1;
        j1++;
        startTime11 = endTime11;
        var name =  data[i][1];
        var location = data[i][5];
        var emailaddress = data[i][4];
        var subject = "Token numbers for Appointments";
        var message ="Dear" +" "+ name +"," + "\nThe token number for your requested appointment is"+ " "+  token + "."+"\nYou can consult doctor from"+" "+  timeSlot1+"."+"\nBelow link includes our branch address"+" " + "https://maps.app.goo.gl/orSzvBYcPD6gngas8."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
         var sorry = "Dear"+" "+ name +"\nSorry to inform you that your appointment cannot be scheduled for today [all slots are filled]."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
        MailApp.sendEmail(emailaddress,subject,message);}
        else if (j1>=3 && data[i][5]=="Andheri East"){
          MailApp.sendEmail(emailaddress,subject,sorry);
        }
        }}
        var k=0;
        var k1=0
        var startTime2 = new Date();
       startTime2.setHours(10,0,0);
       var startTime22 = new Date();
       startTime22.setHours(10,0,0);
      for(var i=0;i<data.length;i++){
      var timestamp = data[i][0];
      var location = data[i][5];
      var endTime2 = new Date(startTime2.getTime()+30*60000);
      var timeSlot = startTime2.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'})+"-"+ endTime2.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'});
      var endTime22 = new Date(startTime2.getTime()+30*60000);
      var timeSlot1 = startTime22.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'})+"-"+ endTime22.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'});
      if(data[i][2]=="Female"){
      if(k<3 && data[i][5]== "Chembur"){
        var token = k+1;
        k++;
        startTime2 = endTime2;
        var name =  data[i][1];
        var location = data[i][5];
        var emailaddress = data[i][4];
        var subject = "Token numbers for Appointments";
        var message ="Dear" +" "+  name +"," + "\nThe token number for your requested appointment is"+" "+  token + "."+"\nYou can consult doctor from"+" "+ timeSlot+"."+"\nBelow link includes our branch address"+" " + "https://maps.app.goo.gl/t2kzaSKjHPgykXUQ6."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
         var sorry = "Dear"+" "+ name +"\nSorry to inform you that your appointment cannot be scheduled for today [all slots are filled]."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
        MailApp.sendEmail(emailaddress,subject,message);}
        else if(k>=3 && data[i][5]=="Chembur"){
          MailApp.sendEmail(emailaddress,subject,sorry);
        }}
        if(data[i][2]=="Male"){ if(k1<3 && data[i][5]== "Chembur"){
        var token = k1+1;
        k1++;
        startTime22 = endTime22;
        var name =  data[i][1];
        var location = data[i][5];
        var emailaddress = data[i][4];
        var subject = "Token numbers for Appointments";
        var message ="Dear" +" "+  name +"," + "\nThe token number for your requested appointment is"+" "+ token + "."+"\nYou can consult doctor from"+" "+ timeSlot1+"."+"\nBelow link includes our branch address"+" " + "https://maps.app.goo.gl/t2kzaSKjHPgykXUQ6."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
         var sorry = "Dear"+" "+ name +"\nSorry to inform you that your appointment cannot be scheduled for today [all slots are filled]."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
        MailApp.sendEmail(emailaddress,subject,message);}
        else if(k>=3 && data[i][5]=="Chembur"){
          MailApp.sendEmail(emailaddress,subject,sorry);
         } }}
        var l=0;
        var l1=0;
        var startTime3 = new Date();
       startTime3.setHours(10,0,0);
       var startTime33 = new Date();
       startTime33.setHours(10,0,0);
        for(var i=0;i<data.length;i++){
      var timestamp = data[i][0];
      var location = data[i][5];
      var endTime3 = new Date(startTime3.getTime()+30*60000);
      var timeSlot = startTime3.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'})+"-"+ endTime3.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'});
      var endTime33 = new Date(startTime33.getTime()+30*60000);
      var timeSlot1 = startTime33.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'})+"-"+ endTime33.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'});
      if(data[i][2]=="Female"){  
      if(l<3 && data[i][5]== "Goregoan West"){
        var token = l+1;
        l++;
        startTime3 = endTime3;
        var name =  data[i][1];
        var location = data[i][5];
        var emailaddress = data[i][4];
        var subject = "Token numbers for Appointments";
        var message ="Dear" +" "+ name +"," + "\nThe token number for your requested appointment is"+" " + token + "."+"\nYou can consult doctor from"+" "+ timeSlot+"."+"\nBelow link includes our branch address"+ " "+ "https://maps.app.goo.gl/iRX2Wm2PoxgCWr9K6."+"\nFor any further queries  please feel free to contact 9652659027."+"\nThank You!";
        var sorry = "Dear"+" "+ name +"\nSorry to inform you that your appointment cannot be scheduled for today [all slots are filled]."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
        MailApp.sendEmail(emailaddress,subject,message);}
        else if(l>=3 && data[i][5]=="Goregoan West"){
          MailApp.sendEmail(emailaddress,subject,sorry);
        }}
        if(data[i][2]=="Male"){
        if(l1<3 && data[i][5]== "Goregoan West"){
        var token = l1+1;
        l1++;
        startTime33 = endTime33;
        var name =  data[i][1];
        var location = data[i][5];
        var emailaddress = data[i][4];
        var subject = "Token numbers for Appointments";
        var message ="Dear" +" "+ name +"," + "\nThe token number for your requested appointment is"+" " + token + "."+"\nYou can consult doctor from"+" "+ timeSlot1+"."+"\nBelow link includes our branch address"+ " "+ "https://maps.app.goo.gl/iRX2Wm2PoxgCWr9K6."+"\nFor any further queries  please feel free to contact 9652659027."+"\nThank You!";
        var sorry = "Dear"+" "+ name +"\nSorry to inform you that your appointment cannot be scheduled for today [all slots are filled]."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
        MailApp.sendEmail(emailaddress,subject,message);}
        else if(l1>=3 && data[i][5]=="Goregoan West"){
          MailApp.sendEmail(emailaddress,subject,sorry);
        }

        }}
        var m=0;
        var m1=0;
         var startTime4 = new Date();
         startTime4.setHours(10,0,0);
          var startTime44 = new Date();
         startTime44.setHours(10,0,0);
        for(var i=0;i<data.length;i++){
      var timestamp = data[i][0];
      var location = data[i][5];
      var endTime4 = new Date(startTime4.getTime()+30*60000);
      var timeSlot = startTime4.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'})+"-"+ endTime4.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'});
      var endTime44 = new Date(startTime44.getTime()+30*60000);
      var timeSlot1 = startTime44.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'})+"-"+ endTime44.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'});
      if(data[i][2]=="Female"){
      if(m<3 && data[i][5]== "Navi Mumbai"){
        var token = m+1;
        m++;
        startTime4 = endTime4;
        var name =  data[i][1];
        var location = data[i][5];
        var emailaddress = data[i][4];
        var subject = "Token numbers for Appointments";
        var message ="Dear" + " " + name +","+ "\nThe token number for your requested appointment is"+" " + token + "."+"\nYou can consult doctor from"+" " + timeSlot+"."+"\nBelow link includes our branch address"+" " + "https://maps.app.goo.gl/Jq5xGaiLN6P2agZ37."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
         var sorry = "Dear"+" "+ name +"\nSorry to inform you that your appointment cannot be scheduled for today [all slots are filled]."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
        MailApp.sendEmail(emailaddress,subject,message);}
        else if (m>=3 && data[i][5]=="Navi Mumbai"){
          MailApp.sendEmail(emailaddress,subject,sorry);
        }}
        if(data[i][2]=="Male"){
         if(m1<3 && data[i][5]== "Navi Mumbai"){
        var token = m1+1;
        m1++;
        startTime44 = endTime44;
        var name =  data[i][1];
        var location = data[i][5];
        var emailaddress = data[i][4];
        var subject = "Token numbers for Appointments";
        var message ="Dear" + " " + name +","+ "\nThe token number for your requested appointment is"+" " +  token + "."+"\nYou can consult doctor from"+" " + timeSlot1+"."+"\nBelow link includes our branch address"+" " + "https://maps.app.goo.gl/Jq5xGaiLN6P2agZ37."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
         var sorry = "Dear"+" "+ name +"\nSorry to inform you that your appointment cannot be scheduled for today [all slots are filled]."+"\nFor any further queries please feel free to contact 9652659027."+"\nThank You!";
        MailApp.sendEmail(emailaddress,subject,message);}
        else if (m1>=3 && data[i][5]=="Navi Mumbai"){
          MailApp.sendEmail(emailaddress,subject,sorry);
        }

        }}}
