import { useState } from "react";

const Form = () => {
    
    const [state, setState] = useState ({
        user: {
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
            designation: "",
            feedback: "",
            check: false,
        },

        users: []
    });

    // Destructuring the state object to access user and users properties
    let {user, users} = state;

    //Function to update forminput and update the state
    const updateInput = (event) => {
        const { name, value, type, checked } = event.target;

        setState((state) => ({
            ...state,
            user: {
                ...state.user,
                [name]: type === "checkbox" ? checked : value,
            },
        }));
    }

    //Funftion to handel form submission and add user to the users array
    
    const registerUser = (event) => {
        event.preventDefault();
        
        setState((state) => ({
            ...state,

            users: [...state.users, state.user],

            // Reset the user object to its initial state after submission
            user: {
                username: "",
                email: "",
                password: "",
                confirmPassword: "",
                designation: "",
                feedback: "",
                check: false,
            }
        }));
    }
    
    
    return (
        <>
            <div className="container mt-1">
                <div className="row">
                    <div className="col-md-4">
                        <div className="card">
                            <div className="card-header bg-success">
                                <p className="h4 text-white">Register</p>
                            </div>

                            <div className="card-body bg-light">
            
                                <form onSubmit={registerUser}>
                                    <div className="mb-3">
                                        <label htmlFor="name" className="form-label">Name</label>
                                        <input type="text" className="form-control" id="username" placeholder="username" name="username" value={state.user.username} onChange={updateInput}></input>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label">Email</label>
                                        <input type="email" className="form-control" id="email" placeholder="user@gmail.com" name="email" value={state.user.email} onChange={updateInput}></input>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="password" className="form-label">Password</label>
                                        <input type="password" className="form-control" placeholder="password" id="password" name="password" value={state.user.password} onChange={updateInput}></input>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                                        <input type="password" className="form-control" placeholder="confirm password" id="confirmPassword" name="confirmPassword" value={state.user.confirmPassword} onChange={updateInput}></input>
                                    </div>
                                    <div className="mb-3">
                                        <select className="form-control" name="designation" value={state.user.designation} onChange={updateInput}>
                                            <option value="">Designation</option>
                                            <option value="frontend-developer">Frontend Developer</option>
                                            <option value="backend-developer">Backend Developer</option>
                                            <option value="mern-stack-developer">MERN Stack Developer</option>
                                            <option value="java-developer">Java Developer</option>
                                            <option value="python-developer">Python Developer</option>
                                            <option value="data-analyst">Data Analyst</option>
                                            <option value="data-scientist">Data Scientist</option>
                                            <option value="software-engineer">Software Engineer</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <textarea className="form-control" placeholder="Feedback" name="feedback" value={state.user.feedback} onChange={updateInput}></textarea>
                                    </div>
                                    <div className="mb-3 form-check">
                                        <input type="checkbox" className="form-check-input" id="check" name="check" checked={state.user.check} onChange={updateInput}></input>
                                        <label className="form-check-label" htmlFor="check">I agree to the terms and conditions</label>
                                    </div>

                                    <button type="submit" className="btn btn-success">Submit</button>
                                </form>

                            </div>
                        </div>
                    </div>

                    <div className="col-md-8">
                        <div className="card">
                            <div className="card-header bg-info">
                                <p className="h4 text-white">Register users Details</p>
                            </div>
                            <div className="card-body bg-light">
                                {state.users.length > 0 ? (
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th>UserName</th>
                                                <th>Email</th>
                                                <th>Designation</th>
                                                <th>Feedback</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {state.users.map((user, index) => (
                                                <tr key={index}>
                                                    <td>{user.username}</td>
                                                    <td>{user.email}</td>
                                                    <td>{user.designation}</td>
                                                    <td>{user.feedback}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <p className="text-center text-muted">No users registered yet.</p>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}
export default Form;