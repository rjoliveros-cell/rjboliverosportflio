import React from 'react';
import SectionLayout from '../SectionLayout';
import { Quote } from 'lucide-react';

const Philosophy: React.FC = () => {
  return (
    <SectionLayout title="My Teaching Philosophy">
      <div className="flex flex-col space-y-6">
        
        {/* Header Quote */}
        <div className="text-center mb-4">
          <Quote className="w-8 h-8 text-gold-400 mx-auto mb-2 opacity-80" />
          <h3 className="text-xl md:text-2xl font-text italic text-gold-400 font-bold tracking-wide">
            "Building better societies, one critical thinker at a time."
          </h3>
        </div>

        {/* Scrollable Content Container */}
        <div className="font-text text-gray-200 text-lg leading-loose text-justify pr-4 max-h-[60vh] overflow-y-auto space-y-6">
          
          <p>
            I believe that teaching Social Studies is not merely about recounting historical dates or economic theories; it is 
            about cultivating a socially conscious citizenry capable of critical thought and informed decision-making. As an 
            educator, my primary goal is to bridge the gap between textbook concepts and real-world realities. I strive to 
            create a learning environment where students can analyze societal structures, understand economic cause-and-effect, 
            and appreciate the complexities of human history. By grounding my instruction in the K-12 
            Curriculum and MELCs, I ensure that every lesson serves a purpose: to empower students with the intellectual 
            tools necessary to navigate and improve the world they will inherit.
          </p>

          <p>
            My approach to instruction is deeply rooted in inclusivity and adaptability. Having researched the experiences 
            of Alternative Learning System (ALS) graduates, I understand that education is not a linear path for everyone. 
            Consequently, I champion a classroom atmosphere that values diverse perspectives and encourages student 
            agency. I utilize performance-based assessments and interactive discussions to move beyond rote 
            memorization, allowing students to demonstrate their understanding in ways that resonate with their unique 
            strengths. I view the classroom as a safe space for discourse, where discipline is maintained not through fear, 
            but through mutual respect and the shared pursuit of knowledge.
          </p>

          <p>
            In an era where information is abundant but accuracy is scarce, I believe the modern educator must also be a 
            digital steward. My experience as a Social Media Team Head has taught me the power of digital platforms in 
            shaping narratives. I integrate this into my pedagogy by teaching students not just how to consume content, 
            but how to evaluate its credibility. I leverage technology to make abstract concepts in Economics and History 
            tangible, using digital tools to foster engagement without compromising academic rigor. I believe that when 
            properly harnessed, technology extends the four walls of the classroom, creating a "borderless" learning 
            community.
          </p>

          <p>
            My philosophy extends beyond the classroom and into the institutional framework that supports learning. 
            Serving as a Senior High School Coordinator and Secretary for the Professional Learning Community (PLC), I 
            have learned that excellent teaching requires excellent administration. I am a firm believer in the importance 
            of data-driven decision-making and systematic organization. Whether it is preparing documentation for PEAC-ESC 
            Accreditation or managing faculty loads, I operate on the principle that operational efficiency directly 
            translates to better student outcomes. When the administrative foundation is strong, teachers are free to 
            teach, and students are free to learn.
          </p>

          <p>
            I believe that the ultimate measure of education is character. My involvement as an adviser for the Supreme 
            Secondary Learner Government and my background in community and religious service (Ministry of Altar 
            Servers, Chiro) ground my belief in holistic development. I aim to produce graduates who are not only 
            academically proficient but also morally courageous. In my interactions with students, I emphasize the values 
            of integrity, service, and leadership. I challenge my students to view their education not as a ticket to personal 
            wealth, but as a responsibility to serve their communities and uphold ethical standards in whatever field they 
            choose.
          </p>

          <p>
            Finally, I believe that a teacher must remain a perpetual student. The landscape of education is constantly 
            shifting, and stagnation is the enemy of excellence. Through my engagement in faculty supervision and 
            professional development planning, I hold myself to the same high standards I expect from my colleagues and 
            students. I am committed to continuous improvement—constantly refining my curriculum, updating my 
            administrative strategies, and expanding my research competencies. I teach because I believe in the 
            transformative power of education, and I lead because I believe that every institution deserves a champion for 
            quality and integrity.
          </p>

        </div>
      </div>
    </SectionLayout>
  );
};

export default Philosophy;