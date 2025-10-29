import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Form from 'react-bootstrap/Form';
import DatePicker from 'react-date-picker';
import Button from 'react-bootstrap/Button';
import 'react-date-picker/dist/DatePicker.css';
import 'react-calendar/dist/Calendar.css';
import Autocomplete from "react-google-autocomplete";

import { useDropzone } from 'react-dropzone';
import { useState, useEffect } from 'react';

export default function New({ auth }) {
    const [value, onChange] = useState(new Date());
    const [files, setFiles] = useState([]);
    const {getRootProps, getInputProps} = useDropzone({
      accept: {
        'image/*': []
      },
      onDrop: acceptedFiles => {
        setFiles(acceptedFiles.map(file => Object.assign(file, {
          preview: URL.createObjectURL(file)
        })));
      }
    });
  
    const thumbs = files.map(file => (
      <li key={file.path}>
        <img
            src={file.preview}
            // Revoke data uri after image is loaded
            onLoad={() => { URL.revokeObjectURL(file.preview) }}
        />
        <p>{file.path} - {file.size} bytes</p>
      </li>
    ));

    useEffect(() => {
      // Make sure to revoke the data uris to avoid memory leaks, will run on unmount
      return () => files.forEach(file => URL.revokeObjectURL(file.preview));
    }, []);
  
  
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">New Itinerary</h2>}
        >

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <Form>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <div {...getRootProps({className: 'dropzone'})}>
                                <input {...getInputProps()} />
                                <p>Drag 'n' drop some files here, or click to select files</p>
                            </div>
                            <aside>
                                <h4>Files</h4>
                                <ul>{thumbs}</ul>
                            </aside>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>Title</Form.Label>
                            <Form.Control type="text" placeholder="name@example.com" />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                            <Form.Label>Date From</Form.Label>
                            <DatePicker onChange={onChange} value={value} />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                            <Form.Label>Date To</Form.Label>
                            <DatePicker onChange={onChange} value={value} />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                            <Form.Label>Date To</Form.Label>
                            <Autocomplete
                                apiKey="AIzaSyA3EvBRItOyjtnDloFhOxPUAHYpqqO_8NE"
                                onPlaceSelected={(place) => {
                                    console.log(place);
                                }}
                            />
                        </Form.Group>
                    </Form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
