import React from 'react'
import Button from '../../component/button';

function Home(props) {
  console.log(props);

  return (
    <div>
      {props.prop1}
      <Button buttonWidth={150} />
    </div>
  )
}

export default Home