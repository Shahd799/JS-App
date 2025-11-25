let arrayOfStudents = [["Shaza", 90, 80, 100 ],
                       ["Asmaa" , 95 , 85 , null],
                       ["Sara" , 100 , 60 , 99],
                       ["Shahd" , 98 , 100 , 99]];
 let countA = 0 , countB = 0 , countC = 0 , countD = 0 ;

 let SumMath = 0;
 let SumEnglish = 0;
 let SumScience = 0;

 for (let i = 0 ; i < arrayOfStudents.length ; i ++) {
    let name = arrayOfStudents [i][0];
    let Math = arrayOfStudents [i][1];
    let English = arrayOfStudents [i][2];
    let Science = arrayOfStudents [i][3];

    if (Math == null){
        console.log(`Warning: ${name} has a missing math score (treat as 0)`);
        Math = 0;
    }
     if (English == null){
        console.log(`Warning: ${name} has a missing english score (treat as 0)`);
        English = 0;
    }
     if (Science == null){
        console.log(`Warning: ${name} has a missing science score (treat as 0)`);
        Science = 0;
    }

    let Total = Math + English + Science;
    let avarage = Total / 3;
     
    let grade = "";

    if (avarage >= 90) {
        grade = "A";
        countA++;
        console.log(`Grade A: ${(countA)}`);
    } else if (avarage >= 80){
        grade = "B";
        countB++;
        console.log(`Grade B: ${(countB)}`);
    } else if (avarage >= 70){
        grade = "C";
        countC++;
        console.log(`Grade C: ${(countC)}`);
    } else {
        grade = "D";
        countD++;
        console.log(`Grade D: ${(countD)}`);
    }

   SumMath += Math;
   SumEnglish += English;
   SumScience += Science;

   console.log(`Name: ${name} | Total: ${Total} | Avarage: ${avarage} | Grade: ${grade}`);
   if (grade === "D") {
    console.log(`Warning: ${name} needs Improvement!`);  
   }
  }

    console.log(`Avarage Math: ${(SumMath / arrayOfStudents.length)}`);
    console.log(`Avarage English: ${(SumEnglish / arrayOfStudents.length)}`);
    console.log(`Avarage Science: ${(SumScience / arrayOfStudents.length)}`);
  
  
  
  
  