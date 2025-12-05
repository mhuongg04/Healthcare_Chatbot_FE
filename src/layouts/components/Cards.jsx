export const AppointmentCard = (date, departmentName, doctorName, status, order) => {
    return (
        <div>
            <h2>${date}</h2>
            <p>${status}</p>
            <br></br>
            <p>Khoa khám bệnh: ${departmentName}</p>
            <p>Bác sĩ điều trị: ${doctorName}</p>
            <p>STT: ${order}</p>
        </div>
    )
}

export const Card = () => {
    return (
        <div>Card</div>
    )
}