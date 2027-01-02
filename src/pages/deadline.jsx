export default function Deadline() {
    let something = {due: "some day", 
        upcoming: "something"
    }
    return (
        <>
            <div>
                <p>Acadamic planer</p>
                <h1>Deadline and Exams</h1>
                <p>{something.due} s{something.upcoming}</p>
            </div>
        </>
    );
}
