import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
selector: 'app-root',
imports: [RouterOutlet],
templateUrl: './app.component.html',
styleUrl: './app.component.css'
})
export class AppComponent {
  name = "JUDAH ZOE ATHALIAH NOEFE";
  title1 = "PERSONAL INFORMATION";
  age = 22;
  gender = "Female";
  dateOfBirth = "August 22, 2002";
  placeOfBirth = "Baguio City";
  contactNumber = "09279613452";
  address = "Upper Pinget, Baguio City";

  title2 = "EDUCATION";
  college = "August 2023 - Present <br> Bachelor of Science in Computer Science <br> University of Baguio <br> Baguio City";
  seniorHighSchool = "June 2021 <br> Science, Technology, Engineering and Mathematics <br> University of the Cordilleras <br> Baguio City";
  juniorHighSchool = "April 2019 <br> Science, Technology and Engineering Program <br> Baguio City National High School <br> Baguio City";
  elementary = "April 2015 <br> Special Education Center <br> Baguio City"

  title3 = "AWARDS & RECOGNITION";
  englishQuiz = "English Quiz Bee <br> Baguio City National High School <br> October 27, 2016";
  choir = "Christmas Cantata 2017 <br> Baguio City National High School <br> December 13, 2017";
  scienceQuiz = "Science Quiz Bee <br> Pines City National High School <br> September 9, 2018";

  title4 = "SKILLS & TALENTS";
  talents = "Singing, Writing Poetry, Knitting";
}