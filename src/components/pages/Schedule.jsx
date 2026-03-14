import React from 'react'

function Schedule() {
  
  const { doctorId } = useParams();
  const [schedules, setSchedules] = useState([]);
  const [scheduleData, setScheduleData] = useState({
    day_of_week: "",
    start_time: "",
    end_time: "",
    slot_duration: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setScheduleData({
      ...scheduleData,
      [name]: value
    });
  };

  const fetchSchedules = async () => {
    try {

      const res = await ApiServices.getDoctorSchedule(doctorId);

      setSchedules(res.schedule);

    } catch (error) {
      console.log(error);
    }
  };

  const handleAddSchedule = async () => {

    try {

      await ApiServices.createSchedule({
        doctor_id: doctorId,
        ...scheduleData
      });

      toast.success("Schedule added");

      fetchSchedules();

    } catch (error) {

      toast.error("Failed to add schedule");
    }

  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  return (
    
    <div className="container mt-4">

      <h4>Doctor Schedule Management</h4>

      <div className="row mt-3">

        <div className="col-md-3">
          <select
            className="form-control"
            name="day_of_week"
            onChange={handleChange}
          >
            <option>Select Day</option>
            <option value="1">Monday</option>
            <option value="2">Tuesday</option>
            <option value="3">Wednesday</option>
            <option value="4">Thursday</option>
            <option value="5">Friday</option>
            <option value="6">Saturday</option>
            <option value="7">Sunday</option>
          </select>
        </div>

        <div className="col-md-3">
          <input
            type="time"
            name="start_time"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="col-md-3">
          <input
            type="time"
            name="end_time"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="col-md-2">
          <input
            type="number"
            name="slot_duration"
            placeholder="Slot (min)"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="col-md-1">
          <button
            className="btn btn-primary"
            onClick={handleAddSchedule}
          >
            Add
          </button>
        </div>

      </div>

      <table className="table mt-4">

        <thead>
          <tr>
            <th>Day</th>
            <th>Start</th>
            <th>End</th>
            <th>Slot Duration</th>
          </tr>
        </thead>

        <tbody>

          {schedules.map((schedule) => (
            <tr key={schedule._id}>
              <td>{schedule.day_of_week}</td>
              <td>{schedule.start_time}</td>
              <td>{schedule.end_time}</td>
              <td>{schedule.slot_duration} mins</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}

export default Schedule