import React from 'react'
import Button from '../../component/button'

function Register() {
    return (
        <>
            <p>
                <label htmlFor="contact-name">Name</label>
                <input
                    type="text"
                    id="contact-name"
                    name="name"
                    onChange={(e) => console.log(e.target.value)}
                    onKeyDown={(e) => console.log(e)}
                    onKeyUp={(e) => console.log(e, 'up')}
                />
            </p>
            <p>
                <label htmlFor="contact-email">Email</label>
                <input type="email" id="contact-email" name="email" />
            </p>
            <p>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="Password" />
            </p>
            <p>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input type="password" id="confirmPassword" name="confirmPassword" />
            </p>

            <input type="checkbox" id="option1" name="option1" value="Option1" onChange={(e) => console.log(e.target.name, e.target.checked)} />
            <label htmlFor="option1">Option 1</label><br />

            <input type="checkbox" id="option2" name="option2" value="Option2" onChange={(e) => console.log(e.target.name, e.target.checked)} />
            <label htmlFor="option2">Option 2</label><br />

            <Button buttonText='Submit' />
        </>
    )
}

export default Register