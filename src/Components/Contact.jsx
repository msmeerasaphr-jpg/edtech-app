
import { FaFacebook, FaLinkedin, FaTwitter } from 'react-icons/fa'; 

const Contact = () => {
  const currentYear = new Date().getFullYear();

  return (
    <><div className="contact-container">
          <h1>Contact us:</h1>
          <p>Feel free to reach out to us through any of the platforms below.</p>

          <div className="social-icons-container">
       
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon facebook">
                  <FaFacebook size={40} />
              </a>

              
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon linkedin">
                  <FaLinkedin size={40} />
              </a>

              
              <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon twitter">
                  <FaTwitter size={40} />
              </a>
          </div>

          <div className="contact-info">
              <p>Email:reachus@brandname.com</p>
          <p>Phone: +141 44678 8995</p>
      </div>
      <footer className="copyright">
              <p>&copy; {currentYear} LearningYourWay(LYW). All rights reserved.</p>
          </footer>
    </div> </>
  );
}

export default Contact;

