export const Modal = ({ modalData }) => {
  return (
    <>
      <div className="modal fade show" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content" >
            <div className="modal-header" style={{ padding: '20px' }}>
              <h5 className="modal-title" id="exampleModalLabel">{modalData.event}</h5>
              <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="modal-body" style={{ padding: '20px' }}>
              {modalData.eventDetails && <div dangerouslySetInnerHTML={{ __html: modalData.eventDetails }} />}
              <a className="btn btn-primary" href={modalData.link} target="_blank">
                Learn More
              </a>
            </div>
            <div className="modal-footer" style={{ padding: '20px' }}>
              <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div ></>);
};