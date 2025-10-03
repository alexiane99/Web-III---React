import DummyParagraph from "../components/dummy-paragraph";
import MainLayout from "../layouts/main-layout";

export default function Index() { // default -> fonction la plus importante 

  // logique 

  let pageId = "page-index";

  // camelCase en React, not snake case
  // doit mettre les accolades pour interpréter la variable de js à html
  // className pour utiliser les classes CSS

  const handleClick = () => {

    alert(123);

  }
  return  (
        
    <>
        <MainLayout title="Accueil" titleColor="red">
          <div 
              id={pageId} 
              className="container"
              onClick={handleClick} 
              
          > 
            <h1>Accueil</h1>
            <p>Hello! </p>
          </div>
        </MainLayout>
        <DummyParagraph></DummyParagraph>
        <DummyParagraph></DummyParagraph>
        <DummyParagraph></DummyParagraph>
        <DummyParagraph></DummyParagraph>
    </>

  )
  
}
