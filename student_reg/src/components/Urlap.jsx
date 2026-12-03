import { useState } from "react"

export default function Urlap(){
    const [formData, setFormData] = useState({
        roll_no: '',
        first_name: '',
        last_name: '',
        father_name: '',
        dob_day: '',
        dob_month: '',
        dob_year: '',
        country_code: '',
        mobile_no: '',
        email: '',
        password: '',
        gender: '',
        dept: '',
        course: '',
        student_photo: '',
        city: '',
        address: ''
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    }
    
    return(
        <div className="form-container">
        <h1>Student Registration Form</h1>

        <form action="#" method="post" encType="multipart/form-data">

            <div className="form-row">
                <div className="label-col">Roll no. :</div>
                <div className="input-col">
                    <input type="text" name="roll_no" onChange={handleChange}/>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">Student name :</div>
                <div className="input-col">
                    <input type="text" name="first_name" className="input-name" placeholder="First Name" onChange={handleChange}/>
                    <span className="separator">-</span>
                    <input type="text" name="last_name" className="input-name" placeholder="Last Name" onChange={handleChange}/>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">Father's name :</div>
                <div className="input-col">
                    <input type="text" name="father_name" onChange={handleChange}/>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">Date of birth :</div>
                <div className="input-col">
                    <input type="text" name="dob_day" className="input-small" placeholder="Day" onChange={handleChange}/>
                    <span className="separator">-</span>
                    <input type="text" name="dob_month" className="input-medium" placeholder="Month" onChange={handleChange}/>
                    <span className="separator">-</span>
                    <input type="text" name="dob_year" className="input-medium" placeholder="Year" onChange={handleChange}/>
                    <span className="hint-text">(DD-MM-YYYY)</span>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">Mobile no. :</div>
                <div className="input-col">
                    <input type="text" name="country_code" className="input-small" value="+91" style={{textalign: "center"}} onChange={handleChange}/>
                    <span className="separator">-</span>
                    <input type="text" name="mobile_no" onChange={handleChange}/>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">Email id :</div>
                <div className="input-col">
                    <input type="email" name="email" onChange={handleChange}/>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">Password :</div>
                <div className="input-col">
                    <input type="password" name="password" onChange={handleChange}/>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">Gender :</div>
                <div className="input-col radio-group">
                    <label className="inline-label"><input type="radio" name="gender" value="male" onChange={handleChange}/> Male</label>
                    <label className="inline-label"><input type="radio" name="gender" value="female" onChange={handleChange}/> Female</label>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">Department :</div>
                <div className="input-col checkbox-group">
                    <label className="inline-label"><input type="checkbox" name="dept" value="cse" onChange={handleChange}/> CSE</label>
                    <label className="inline-label"><input type="checkbox" name="dept" value="it" onChange={handleChange}/> IT</label>
                    <label className="inline-label"><input type="checkbox" name="dept" value="ece" onChange={handleChange}/> ECE</label>
                    <label className="inline-label"><input type="checkbox" name="dept" value="civil" onChange={handleChange}/> Civil</label>
                    <label className="inline-label"><input type="checkbox" name="dept" value="mech" onChange={handleChange}/> Mech</label>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">Course :</div>
                <div className="input-col">
                    <select name="course" onChange={handleChange}>
                        <option value="">----------------------- Select Current Course's -----------------------
                        </option>
                        <option value="btech">B.Tech</option>
                        <option value="mtech">M.Tech</option>
                        <option value="bsc">B.Sc</option>
                        <option value="msc">M.Sc</option>
                    </select>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">Student photo :</div>
                <div className="input-col">
                    <input type="file" name="student_photo" onChange={handleChange}/>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col">City :</div>
                <div className="input-col">
                    <input type="text" name="city" onChange={handleChange}/>
                </div>
            </div>

            <div className="form-row">
                <div className="label-col" style={{alignself: "flex-start", paddingtop: "5px"}}>Address :</div>
                <div className="input-col">
                    <textarea name="address" onChange={handleChange}></textarea>
                </div>
            </div>

            <div className="button-row">
                <input type="submit" value="Register" onClick={handleSubmit}/>
            </div>

        </form>
    </div>
    )
}