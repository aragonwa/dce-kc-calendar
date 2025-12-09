export function MultiModal({ modalData, launchModal, setPreviousElement }) {
  const dataArray = [];
  for (var i in modalData.events) {
    dataArray.push(modalData.events[i]);
  }
  return (
    <div className="modal fade" id="exampleMultiModal" tabIndex="-1">
      <div className="modal-dialog  modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-header" style={{ padding: '20px' }}>
            <h5 className="modal-title" id="exampleModalLabel">
              Events on {modalData?.date}
            </h5>
            <button type="button" className="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true">&times;</span></button>
          </div>

          <div className="modal-body">
            {modalData?.events?.length > 0 ? (
              modalData.events.map((evt) => (
                <div key={evt.id} className="mb-2">
                  <a
                    href="#"
                    onClick={(e) => {
                      //  close MultiModal
                      window.$('#exampleMultiModal').modal('hide');
                      //  open single-event Modal
                      launchModal(e, evt.id);
                      setPreviousElement(e.target);
                    }}
                    className="calendar-event-link"
                  >
                    {evt.event}
                  </a>
                </div>
              ))
            ) : (
              <div>No events for this date</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}