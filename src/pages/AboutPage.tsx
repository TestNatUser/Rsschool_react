import githubLogo from '../styles/github.svg';
import rsSchoolLogo from '../styles/rs_school_js.svg';

function AboutPage() {
  return (
    <div className="page-description">
      <h1>About</h1>
      <div>
        This application was built by github user TestNatUser:
        <a title="github link" href="https://github.com/TestNatUser">
          <img id="github" src={githubLogo} alt="github logo" />
        </a>
      </div>
      <div>
        <a title="rs_school_logo" href="https://rs.school/courses/reactjs">
          <img id="rs_school_logo" src={rsSchoolLogo} alt="Rs school logo" />
        </a>
      </div>
    </div>
  );
}

export default AboutPage;
