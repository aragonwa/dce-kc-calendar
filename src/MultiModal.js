export const MultiModal = ({ modalData }) => {
  const dataArray = [];
  for(var i in modalData.events){
    dataArray.push(modalData.events[i])
  }
  return (
    <>
      <div className="modal fade show" id="exampleMultiModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" >
        <div className="modal-dialog  modal-dialog-centered modal-lg">
          <div className="modal-content" >
            <div className="modal-header" style={{ padding: '20px' }}>
              <h5 className="modal-title" id="exampleModalLabel">{modalData.date}</h5>  
              <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="modal-body" style={{ padding: '20px' }}>
              {dataArray.map((evt, i) => {
                return (
                  <div key={i} className="calendar-month-details">
                    <p>
                      <a href={evt.link} dangerouslySetInnerHTML={{ __html: evt.event }}/>
                    </p>
                  </div>
                );
              })}              
            </div>
          </div>
        </div>
      </div ></>);
};